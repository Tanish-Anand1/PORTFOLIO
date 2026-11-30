import { writingPosts } from "../content/writing.js";

export const site = {
  name: "Tanish Anand",
  url: "https://tanishanand.com",
  email: "tanish@tryvivacity.com",
  emailUrl: "mailto:tanish@tryvivacity.com",
  github: "https://github.com/Tanish-Anand1",
  twitter: "https://x.com/sullaxive",
  linkedin: "https://linkedin.com/in/tanish-anand24",
  vivacity: "https://tryvivacity.com/",
  vivacityDemo: "https://demo.tryvivacity.com/workspace",
  sameAs: [
    "https://github.com/Tanish-Anand1",
    "https://linkedin.com/in/tanish-anand24",
    "https://x.com/sullaxive",
  ],
  metadataLinks: [
    "https://tanishanand.com/",
    "mailto:tanish@tryvivacity.com",
    "https://github.com/Tanish-Anand1",
    "https://linkedin.com/in/tanish-anand24",
    "https://x.com/sullaxive",
    "https://tryvivacity.com/",
    "https://demo.tryvivacity.com/workspace",
  ],
};

export const vivacityLead = "We build virtual labs where AI agents help robotics teams test hypotheses about the physical world.";
export const proof = [
  ["Over 500", "teams have tried it"],
  ["More than 52,000", "simulation hours"],
  ["Roughly 300,000", "physics trials"],
  ["78%", "agent-initiated trials"],
];
export const researchLinks = {
  github: "https://github.com/Vivacity-Super-Intelligence/vivacity-research-artifacts",
  doi: "https://doi.org/10.5281/zenodo.24635552",
};

export const workHistory = [
  { id: "cd-projekt-red", organization: "CD Projekt RED", logo: "cdprojektred", description: "Worked on machine learning for in-game physics." },
  { id: "iit-kanpur", organization: "IIT Kanpur", logo: "iitk", description: "Researched diffusion models as a fellow." },
  { id: "prolearn", organization: "ProLearn", logo: "prolearn", description: "Founding engineer." },
  { id: "prixx-robotics", organization: "Prixx Robotics", href: "/projects/robowars", description: "Lead engineer and driver." },
  { id: "byteforge", organization: "ByteForge", href: "/projects/byteforge", description: "Co-founded a student technical community serving 4,500-plus participants." },
  { id: "recognition", organization: "Emergent Ventures", logo: "emergent", href: "https://www.mercatus.org/emergent-ventures", description: "Mercatus Center fellow. Received a $10K grant." },
];

export const projects = [
  {
    slug: "robowars",
    title: "Robowars",
    category: "Hardware",
    subtitle: "Combat robotics with Prixx Robotics.",
    summary: "Lead engineer and driver at Prixx Robotics.",
    role: "Lead engineer and driver",
    tech: ["Robotics"],
    gallery: [
      {
        src: "/story/prixx-rudra.webp",
        alt: "Rudra, a black combat robot with yellow wheels and Prixx Robotics lettering",
        caption: "Rudra, a 1.5 kg combat robot from Prixx Robotics.",
        width: 1080,
        height: 1080,
      },
      ...[
        ["/story/robot-concept.jpg", "Early combat-robot concept"],
        ["/story/robot-build.jpg", "Robot assembly on a workshop floor"],
        ["/story/robowar-arena.jpg", "Robots in a competition arena"],
        ["/story/robowar-team.jpg", "Robotics team beside the arena"],
      ].map(([src, alt]) => ({ src, alt, width: 720, height: 540 })),
    ],
  },
  {
    slug: "byteforge",
    title: "ByteForge",
    category: "Community",
    subtitle: "A student technical community.",
    summary: "I co-founded ByteForge, a student technical community serving 4,500-plus participants.",
    role: "Co-founder",
    tech: ["Community"],
  },
  {
    slug: "orca",
    title: "ORCA",
    category: "AI",
    subtitle: "What it takes for an agent to turn a message into a completed task.",
    summary: "Notes on designing an agent that acts on a request.",
    tech: ["AI agents"],
    relatedPost: "orca-agents-that-act",
  },
];

export const posts = writingPosts;

export const routeList = [
  "/", "/vivacity", "/projects", "/work", "/writing", "/orbit",
  ...projects.map((project) => `/projects/${project.slug}`),
  ...posts.map((post) => `/writing/${post.slug}`),
];

export const privateRouteList = ["/admin"];

export function routeMeta(path) {
  const project = projects.find((item) => path === `/projects/${item.slug}`);
  const post = posts.find((item) => path === `/writing/${item.slug}`);
  const base = {
    "/": ["Tanish Anand | Vivacity co-founder and CTO", "Tanish Anand is the co-founder and CTO of Vivacity, which builds virtual labs for AI agents and robotics teams. Run a payload experiment in simulation."],
    "/vivacity": ["Vivacity", "Register a robot, commit a prediction, and test it against simulation traces with Vivacity."],
    "/projects": ["Projects", "Robotics, community, and agent projects by Tanish Anand."],
    "/work": ["Background", "Tanish Anand’s work and background in robotics, machine learning, and building Vivacity."],
    "/writing": ["Writing", "Essays on building Vivacity and designing agents that act."],
    "/orbit": ["Orbital sandbox", "An interactive two-body orbital simulation that runs in the browser."],
    "/admin": ["Writer desk", "A private editor for drafting and revising writing."],
  };
  const [title, description] = project ? [project.title, project.summary]
    : post ? [post.title, post.summary]
    : base[path] || ["Page not found", "This page could not be found."];
  return { title: path === "/" ? title : `${title} | Tanish Anand`, description };
}
