export const writingPosts = [
  {
    slug: "building-vivacity",
    year: "2026",
    title: "Why we started Vivacity",
    summary: "How we came to build virtual labs for robotics teams.",
    dateLabel: "Nov 2026",
    dateISO: "2026-11-14",
    body: [
      "A robotics team investigating a failure has to decide what to change first. If the gripper drops a part, it could be the payload, the contact surfaces, or the movement. Each explanation suggests a different test.",
      "We started Vivacity to give agents a place to run those tests. A team registers its robot, picks a variable, and commits a prediction before the simulation starts. The trace shows what happened, so the team can judge that prediction and decide what to try next.",
      "Hardware measurements come later. The simulation helps us choose what to measure when the robot is on the bench.",
    ],
  },
  {
    slug: "orca-agents-that-act",
    year: "2026",
    title: "What ORCA taught me about agents that act",
    summary: "What it takes for an agent to turn a message into a completed task.",
    dateLabel: "Jul 2026",
    dateISO: "2026-07-31",
    body: [
      "A message describes what someone wants. An agent has to act on it, read the new state, and check whether it actually finished the job.",
      "That’s the part I keep coming back to from ORCA. A screen changes halfway through a task. A tap opens the wrong thing. The agent needs to see what happened before it decides what to do next.",
      "I think about Vivacity the same way. After an agent picks an experiment, I want to see its prediction and the trace it used to judge the result.",
    ],
  },
];
