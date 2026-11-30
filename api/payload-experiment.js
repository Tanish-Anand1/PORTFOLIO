import { randomBytes } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

const runtime = "https://demo.tryvivacity.com/runtime";
const masses = [60, 150];
const fixture = {
  name: "Portfolio payload comparison",
  environment_id: "desktop",
  robot_id: "panda",
  gripper_id: "panda_parallel",
  operation_id: "pick_place",
  seed: 7,
  target_position: [0.5, -0.15, 0.026],
  destination_position: [0.5, 0.18, 0.026],
  object_half_sizes: [0.025, 0.025, 0.025],
  object_friction: 1,
  trial_mode: "fixed",
  validation_trials: 3,
  randomization_cycles: 1,
  realtime_speed: 4,
};
const recent = new Map();
let active = 0;

function reply(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { "cache-control": "no-store", ...headers } });
}

function runtimeId(value) {
  if (typeof value !== "string" || !/^[\w-]{1,80}$/.test(value)) {
    throw new Error("Invalid runtime identifier");
  }
  return value;
}

function point(value) {
  return Array.isArray(value) && value.length === 3 && value.every(Number.isFinite)
    ? value.map((n) => Number(n.toFixed(5)))
    : null;
}

function readTrace(branch) {
  if (branch.source !== "measured_mujoco_trace" || !Array.isArray(branch.frames)) return [];
  const step = Math.max(1, Math.ceil(branch.frames.length / 180));
  return branch.frames.flatMap((frame, index, frames) => {
    if (index % step && index !== frames.length - 1) return [];
    const gripper = point(frame.end_effector);
    const cube = point(frame.cube_position);
    if (!gripper || !cube || !Number.isFinite(frame.time)) return [];
    const joints = (frame.body_transforms || []).flatMap(({ name, position }) => {
      const coordinate = point(position);
      return /(?:^|_)link[0-7]$/.test(name) && coordinate ? [coordinate] : [];
    });
    return [{ time: frame.time, phase: frame.phase || "sample", gripper, cube, joints }];
  });
}

async function simulate(mass, prediction, signal) {
  const headers = { "x-workspace-token": randomBytes(36).toString("base64url") };
  async function call(path, body) {
    const response = await fetch(runtime + path, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? headers : { ...headers, "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
      redirect: "error",
    });
    if (!response.ok) throw new Error(`Vivacity returned HTTP ${response.status}`);
    return response.json();
  }

  const config = await call("/v1/workspace/configurations", { ...fixture, object_mass_kg: mass / 1000 });
  const started = await call(`/v1/workspace/configurations/${runtimeId(config.id)}/runs`, {});
  if (typeof started.session_token !== "string") throw new Error("Missing session capability");
  headers["x-session-token"] = started.session_token;
  let session = started.session;
  const sessionId = runtimeId(session.id);
  while (session.status === "active" || session.status === "stopping") {
    await wait(1250, undefined, { signal });
    session = await call(`/v1/sessions/${sessionId}`);
  }
  if (session.status !== "completed") throw new Error("Simulation session did not complete");
  const id = runtimeId(session.experiments?.at(-1));
  const [experiment, replay] = await Promise.all([
    call(`/v1/experiments/${id}`),
    call(`/v1/experiments/${id}/replay`),
  ]);
  if (experiment.status !== "completed" || replay.backend !== "mujoco" || replay.stale || replay.config?.cube_mass !== mass / 1000) {
    throw new Error("Replay does not match this simulation");
  }
  const result = experiment.result;
  const branchId = result?.execution_branch_id ?? experiment.selected_branch_id;
  // If every candidate failed, use the highest-ranked branch with measured motion.
  const candidates = branchId ? [branchId] : result?.ranked_branch_ids ?? [];
  for (const candidate of candidates) {
    const branch = replay.branches.find((entry) => entry.branch_id === candidate);
    if (!branch || typeof branch.evaluation?.success !== "boolean") continue;
    const frames = readTrace(branch);
    if (frames.length < 2 || frames.at(-1).time <= frames[0].time) continue;
    const grade = branch.evaluation;
    return {
      mass, prediction, passed: grade.success, id, branchId: runtimeId(branch.branch_id),
      status: grade.status,
      goalErrorM: Number.isFinite(grade.goal_error_m) ? grade.goal_error_m : null,
      destination: fixture.destination_position,
      frames,
    };
  }
  throw new Error("No measured arm trace");
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return reply({ error: "Start the experiment from the portfolio." }, 403);
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) {
    return reply({ error: "Send two predictions as JSON." }, 415);
  }
  let predictions;
  try {
    // This contract contains only two short choices.
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let body = "";
    let length = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > 128) {
        await reader.cancel();
        return reply({ error: "Send only two predictions." }, 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    predictions = JSON.parse(body + decoder.decode());
  } catch {
    return reply({ error: "Send two predictions as JSON." }, 400);
  }
  if (!Array.isArray(predictions) || predictions.length !== 2 || !predictions.every((value) => value === "pass" || value === "fail")) {
    return reply({ error: "Choose pass or fail for each payload." }, 400);
  }
  const now = Date.now();
  for (const [client, until] of recent) if (until <= now) recent.delete(client);
  const client = request.headers.get("x-vercel-forwarded-for");
  if (active >= 3 || (client && recent.has(client))) {
    return reply({ error: "The simulator is busy. Try again shortly." }, 429, { "retry-after": "15" });
  }
  if (client) recent.set(client, now + 15_000);
  active += 1;
  try {
    const signal = AbortSignal.timeout(145_000);
    const results = await Promise.allSettled(masses.map((mass, index) => simulate(mass, predictions[index], signal)));
    const runs = results.map((result, index) => {
      if (result.status === "fulfilled") return result.value;
      console.warn(`Portfolio payload simulation (${masses[index]} g): ${result.reason?.message}`);
      return { mass: masses[index], prediction: predictions[index], error: "The simulation did not return a measured trace." };
    });
    return reply({ runs }, runs.every((run) => run.error) ? 502 : 200);
  } finally {
    active -= 1;
  }
}
