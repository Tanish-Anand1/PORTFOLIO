import { useEffect, useState } from "react";

const masses = [60, 150];
const project = ([x, y, z]) => [84 + 245 * x + 125 * y, 157 + 29 * x - 57 * y - 190 * z];
const pointList = (points) => points.map((point) => project(point).join(",")).join(" ");
const word = (value) => value === "pass" ? "Pass" : "Fail";
const coordinates = (point) => point.map((value) => value.toFixed(3)).join(", ");

function MotionReplay({ run }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { frames } = run;
  const frame = frames[index];
  useEffect(() => {
    if (!playing) return;
    const next = frames[index + 1];
    const delay = next ? Math.max(20, (next.time - frame.time) * 1000) : 0;
    const timer = window.setTimeout(() => {
      if (next) setIndex(index + 1);
      else setPlaying(false);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, index, frames, frame.time]);

  const [gx, gy] = project(frame.gripper);
  const [cx, cy] = project(frame.cube);
  const [tx, ty] = project(run.destination);
  const links = [...frame.joints, frame.gripper];
  return (
    <figure className="payload-replay">
      <svg viewBox="0 0 360 200" role="img" aria-label={`${run.mass} g arm and payload, projected from the simulation trace`}>
        <polygon className="payload-table" points={pointList([[0,-.4,0],[.85,-.4,0],[.85,.4,0],[0,.4,0]])} />
        <circle className="payload-target" cx={tx} cy={ty} r="8" />
        <polyline className="payload-track" points={pointList(frames.slice(0, index + 1).map((sample) => sample.gripper))} />
        <polyline className="payload-arm" points={pointList(links)} />
        {links.map((link, linkIndex) => {
          const [x, y] = project(link);
          return <circle className="payload-joint" key={linkIndex} cx={x} cy={y} r="4" />;
        })}
        <circle className="payload-gripper" cx={gx} cy={gy} r="4" />
        <rect className="payload-cube" x={cx - 4} y={cy - 4} width="8" height="8" />
      </svg>
      <figcaption className="payload-playback">
        <button type="button" onClick={() => {
          if (!playing && index === frames.length - 1) setIndex(0);
          setPlaying(!playing);
        }}>{playing ? "Pause trace" : "Replay trace"}</button>
        <label>
          <span>Trace time · {(frame.time - frames[0].time).toFixed(2)} s</span>
          <input type="range" min="0" max={frames.length - 1} value={index} onChange={(event) => {
            setPlaying(false);
            setIndex(Number(event.target.value));
          }} />
        </label>
      </figcaption>
      <p className="mono payload-sample">{frame.phase.replaceAll("_", " ")} · payload position ({coordinates(frame.cube)}) m</p>
    </figure>
  );
}

function downloadLog(runs) {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ source: "Vivacity MuJoCo simulation", runs }, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "vivacity-payload-run.json";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PayloadExperiment() {
  const [predictions, setPredictions] = useState(["", ""]);
  const [state, setState] = useState({ kind: "idle" });
  const running = state.kind === "running";
  const completed = state.kind === "complete";
  const runs = completed ? state.runs : [];
  const [selected, setSelected] = useState(0);
  const current = runs[selected];

  async function runExperiment(event) {
    event.preventDefault();
    if (running || completed || predictions.some((value) => !value)) return;
    setState({ kind: "running" });
    try {
      const response = await fetch("/api/payload-experiment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(predictions),
        signal: AbortSignal.timeout(150_000),
      });
      const result = await response.json();
      if (!response.ok || !Array.isArray(result.runs)) {
        setState({ kind: "error", message: response.status === 429 ? "The simulator is busy. Try again shortly." : "The simulation didn’t finish. Try again." });
        return;
      }
      setSelected(Math.max(0, result.runs.findIndex((run) => !run.error)));
      setState({ kind: "complete", runs: result.runs });
    } catch {
      setState({ kind: "error", message: "The simulation didn’t finish. Try again." });
    }
  }

  return (
    <section id="agent-run" className="agent-run payload-experiment" aria-labelledby="payload-title">
      <p className="experiment-kicker mono">VIVACITY / LIVE SIMULATION</p>
      <h2 id="payload-title">Run a payload experiment</h2>
      <p className="agent-run-intro">
        Same arm, same pick-and-place task, two payloads. Predict each outcome before running the simulations. No signup.
      </p>
      <form onSubmit={runExperiment}>
        <div className="payload-picks">
          {masses.map((mass, index) => (
            <fieldset key={mass} disabled={running || completed}>
              <legend>{mass} g payload</legend>
              {["pass", "fail"].map((value) => (
                <label key={value}>
                  <input type="radio" name={`prediction-${mass}`} value={value} checked={predictions[index] === value} onChange={() => {
                    setPredictions((previous) => previous.map((entry, i) => i === index ? value : entry));
                  }} />
                  {word(value)}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        {!completed && <button className="button agent-run-start" type="submit" disabled={running || predictions.some((value) => !value)}>
          {state.kind === "error" ? "Retry simulations" : "Lock predictions and run"}
        </button>}
      </form>
      <p className="payload-status" role="status">
        {running && "Predictions locked. Running both simulations…"}
        {state.kind === "error" && state.message}
        {completed && (runs.some((run) => run.error) ? "One run returned a measured trace. You can run both again." : "Both runs finished. Compare your predictions with the measured outcomes.")}
      </p>
      {completed && <>
        <p className="caption">Pass condition: grasp, lift, carry and release the cube so it settles on the table within 25 mm of the destination, while satisfying the simulator’s contact checks.</p>
        <div className="payload-outcomes" role="group" aria-label="Choose a simulation trace">
          {runs.map((run, index) => (
            <button type="button" key={run.mass} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <strong>{run.mass} g</strong>
              <span>Predicted {word(run.prediction).toLowerCase()}</span>
              <span>{run.error ? "Trace unavailable" : run.passed ? "Simulation passed" : "Simulation failed"}</span>
            </button>
          ))}
        </div>
        {current.error ? <p>{current.error}</p> : <MotionReplay key={current.id} run={current} />}
        <details className="payload-log">
          <summary>View run log</summary>
          {runs.map((run) => (
            <p key={run.mass}>
              <strong>{run.mass} g · </strong>
              {run.error || `${run.status.replaceAll("_", " ")} · ${run.frames.length} recorded samples`}
              {Number.isFinite(run.goalErrorM) && ` · ${(run.goalErrorM * 1000).toFixed(1)} mm final placement error`}
            </p>
          ))}
          <button type="button" className="button" onClick={() => downloadLog(runs)}>Download trace log</button>
        </details>
        <button className="button agent-run-start" type="button" onClick={() => {
          setPredictions(["", ""]);
          setState({ kind: "idle" });
        }}>Run again</button>
      </>}
    </section>
  );
}
