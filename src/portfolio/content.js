import { writingPosts } from "../content/writing.js";

export const site = {
  name: "Tanish Anand",
  url: "https://tanishanand.com",
  email: "tanishanand@paxus.in",
  emailUrl: "mailto:tanishanand@paxus.in",
  booking: "https://cal.com/tanishanand",
  github: "https://github.com/Tanish-Anand1",
  twitter: "https://x.com/sullaxive",
  linkedin: "https://linkedin.com/in/tanish-anand24",
  vivacity: "https://tryvivacity.com/",
  vivacityDemo: "https://demo.tryvivacity.com/workspace",
  argus: "https://osirisai.live",
  sameAs: [
    "https://github.com/Tanish-Anand1",
    "https://linkedin.com/in/tanish-anand24",
    "https://x.com/sullaxive",
  ],
  metadataLinks: [
    "https://tanishanand.com/",
    "mailto:tanishanand@paxus.in",
    "https://github.com/Tanish-Anand1",
    "https://linkedin.com/in/tanish-anand24",
    "https://x.com/sullaxive",
    "https://cal.com/tanishanand",
    "https://tryvivacity.com/",
    "https://demo.tryvivacity.com/workspace",
    "https://osirisai.live",
  ],
};

// Attribution is kept in docs/portfolio-content-sources.md. Never infer an
// employment title, a paper, or a model contribution from an institution name.
export const projects = [
  {
    slug: "orca",
    title: "ORCA",
    category: "AI",
    year: "2026",
    subtitle: "An Android agent, reached through messaging apps.",
    summary:
      "A WhatsApp and Telegram agent that operated Android apps and reached 11,000+ users before a technology acquisition.",
    role: "Co-founder & CTO",
    status: "Technology acquired",
    tech: ["Android", "AI agents", "WhatsApp", "Telegram"],
    sections: [
      {
        title: "From a message to an action",
        body: [
          "I co-founded ORCA and built an Android agent that took requests through WhatsApp and Telegram, then operated apps on the phone. It reached more than 11,000 users before its technology was acquired.",
          "After the acquisition, I worked on integrating the core technology into native food-ordering capabilities in the JioHotstar ecosystem.",
        ],
      },
      {
        title: "What the work taught me",
        body: [
          "A conversational interface only matters when it can carry a request through to an action. The product depended on connecting language, Android interactions, and the state of the task as it unfolded.",
        ],
      },
    ],
  },
  {
    slug: "robowars",
    title: "Robowars",
    category: "Hardware",
    year: "2025",
    subtitle: "8 kg. One arena.",
    summary:
      "Combat robotics. Winner in the 1.5 kg category at Battle of Robots, Russia, and the 8 kg category at IIT Bombay’s International Robowars 2025.",
    role: "Builder & competitor",
    status: "Competition winner",
    tech: ["Mechanical design", "Embedded systems", "Robotics"],
    image: "/story/robot-later-build.jpg",
    alt: "Combat robot from Tanish’s build archive",
    sections: [
      {
        title: "Building for contact",
        body: [
          "I won the 1.5 kg category at Battle of Robots in Russia in 2024 as lead driver and engineer with Prixx Robotics. In 2025, I also won the 8 kg category at IIT Bombay’s International Robowars. Robotics took my work from software into motors, batteries, mechanical tolerances, and repair.",
          "The weight limit makes every part a trade-off. Structure, drive, power, and protection share the same budget. The design has to survive impact while remaining controllable.",
        ],
      },
      {
        title: "The build archive",
        body: [
          "These photographs follow the work from an early concept to assembled robots and arena testing. The iteration happened across builds: assemble, test, inspect the damage, change the design.",
          "The photographs are from my robotics archive. They show the broader build process and are not all from the same competition.",
        ],
      },
    ],
    gallery: [
      "/story/robot-concept.jpg",
      "/story/robot-build.jpg",
      "/story/robowar-arena.jpg",
      "/story/robowar-team.jpg",
    ],
  },
  {
    slug: "osiris",
    title: "ARGUS",
    category: "Systems",
    year: "2026",
    subtitle: "A world of signals, in one view.",
    summary:
      "A WebGL interface for flight, maritime, camera, seismic, and broadcast data.",
    role: "Builder",
    status: "Public project",
    tech: ["TypeScript", "Next.js", "MapLibre GL", "WebGL"],
    sections: [
      {
        title: "The ingest problem",
        body: [
          "ARGUS brings ADS-B flight data, AIS maritime positions, camera feeds, seismic events, and live broadcasts into a geographic interface. The work sits across data ingestion, stream handling, and GPU rendering.",
          "Different feeds arrive at different rates. Video streams need reconnect logic and browser-compatible formats. Position packets need timestamps that remain meaningful when they are displayed beside a video observation.",
        ],
      },
      {
        title: "Keeping the renderer responsive",
        body: [
          "The camera-ingest work uses a worker to reconnect and remux incoming streams. Reusing typed arrays reduces allocation churn during continuous decoding. The map is rendered through WebGL, keeping geographic interaction separate from feed handling.",
          "Feed availability depends on the upstream providers, which is basically the polite way of saying the internet can be a little dubass sometimes.",
        ],
      },
    ],
    relatedPost: "osiris-camera-ingest",
  },
  {
    slug: "airis",
    title: "AIRIS",
    category: "Hardware",
    year: "2026",
    subtitle: "Firmware at the hardware boundary.",
    summary:
      "Bare-metal STM32F405 flight-computer firmware for a hybrid-rocket avionics project.",
    role: "Firmware developer",
    status: "Hardware build in progress",
    tech: ["STM32F405", "Bare metal", "IMU", "Barometer", "DFU"],
    sections: [
      {
        title: "Avionics",
        body: [
          "I wrote the flight-computer firmware for AIRIS on an STM32F405, including IMU and barometer driver integration. The image was flashed and checked through DFU. The hardware build remains in progress.",
          "This work is at the boundary between sensor measurements and the software that consumes them. Device configuration, sampling, and interpreting measurements belong to the firmware layer.",
        ],
      },
      {
        title: "Current state",
        body: [
          "Firmware and device integration are the completed portion. The hardware build is still in progress.",
        ],
      },
    ],
  },
  {
    slug: "orbis-2045",
    title: "ORBIS 2045",
    category: "AI",
    year: "2026",
    subtitle: "A local model that can operate an Android phone.",
    summary:
      "A Raspberry Pi device running a local language model that controls Android phones through ADB.",
    role: "Builder",
    status: "Project",
    tech: ["Raspberry Pi", "Local language models", "Android Debug Bridge"],
    sections: [
      {
        title: "Local reasoning, device actions",
        body: [
          "ORBIS 2045 pairs a Raspberry Pi with a local language model and Android Debug Bridge. The model can turn a request into actions on a connected phone.",
          "The project explores an agent loop where inference stays on the device and actions cross a concrete software boundary.",
        ],
      },
    ],
  },
  {
    slug: "sudo",
    title: "Sudo",
    category: "AI",
    year: "2026",
    subtitle: "Customer discovery from public conversations.",
    summary:
      "An AI platform that finds relevant discussions on Hacker News, GitHub, and X so founders can engage with potential customers.",
    role: "Builder",
    status: "Public project",
    tech: ["AI", "Hacker News", "GitHub", "X"],
    link: "https://trysudo.in",
    sections: [
      {
        title: "Find the conversation",
        body: [
          "Sudo searches public conversations on Hacker News, GitHub, and X for discussions relevant to a founder’s product, then helps the founder engage with people who may have the problem.",
        ],
      },
    ],
  },
  {
    slug: "whocodedmore",
    title: "WhoCodedMore",
    category: "Systems",
    year: "2026",
    subtitle: "A local-first view of coding work and AI usage.",
    summary:
      "A CLI that measures code contributions and AI token use across coding agents, with private local analysis and public leaderboards.",
    role: "Co-builder",
    status: "Public project",
    tech: ["CLI", "Developer tools", "Local analysis"],
    link: "https://whocodedmore.com",
    sections: [
      {
        title: "Contribution data on your machine",
        body: [
          "WhoCodedMore measures code contributions and AI token usage across coding agents. Analysis can stay local, while an opt-in public leaderboard makes comparisons possible.",
          "The local analysis and public leaderboard are separate parts of the product, so private working data does not need to be published to use the tool.",
        ],
      },
    ],
  },
  {
    slug: "clusterorch-gym",
    title: "ClusterOrch-Gym",
    category: "AI",
    year: "2026",
    subtitle: "A benchmark for agents that recover distributed training.",
    summary:
      "A reinforcement-learning benchmark for diagnosing and recovering from distributed GPU training failures.",
    role: "Builder",
    status: "Research project",
    tech: ["Reinforcement learning", "Distributed systems", "GPU training"],
    sections: [
      {
        title: "Diagnose, recover, measure",
        body: [
          "ClusterOrch-Gym frames failures in distributed GPU training as an environment where agents can diagnose a problem and choose a recovery action.",
          "The benchmark is intended to make recovery strategies comparable across repeatable failure scenarios.",
        ],
      },
    ],
  },
  {
    slug: "educore",
    title: "EduCore",
    category: "AI",
    year: "2025",
    subtitle: "Inference without an internet connection.",
    summary:
      "A solar-powered learning-device project for rural India, built around quantized Phi-3 Mini on Raspberry Pi.",
    role: "Builder",
    status: "Hardware BOM complete",
    tech: ["Raspberry Pi", "llama.cpp", "Phi-3 Mini", "Python"],
    sections: [
      {
        title: "Local inference",
        body: [
          "EduCore explores an adaptive learning device that can operate offline. Its hardware plan combines a Raspberry Pi, solar power, and a quantized Phi-3 Mini model.",
          "The constraint is the whole system: model memory, response time, energy use, and the learning interface have to fit on one device. Quantization reduces the memory needed to hold model weights.",
        ],
      },
      {
        title: "Project state",
        body: [
          "The hardware bill of materials is complete. Device testing and evaluation with students are the next questions for the project.",
        ],
      },
    ],
  },
  {
    slug: "synora",
    title: "SYNORA",
    category: "AI",
    year: "2026",
    subtitle: "Exploratory research into brain-signal representations.",
    summary:
      "An exploratory neuroscience initiative studying whether brain activity can be mapped to interpretable representations of cognitive states.",
    role: "Research project",
    status: "Exploratory",
    tech: ["Neuroscience", "Machine learning", "Representation learning"],
    sections: [
      {
        title: "An open research question",
        body: [
          "SYNORA explores methods for relating brain activity to interpretable representations of cognitive states. It is an early research direction, not a validated system for decoding thoughts or mental imagery.",
          "The work begins with the measurement and representation problem: what a signal contains, what can be inferred from it, and how uncertainty should be reported.",
        ],
      },
    ],
  },
  {
    slug: "physicsgpt",
    title: "PhysicsGPT",
    category: "AI",
    year: "2025",
    subtitle: "A physics tutor that runs locally.",
    summary:
      "An offline language-model tutor focused on the CBSE Physics curriculum and edge deployment.",
    role: "Builder",
    status: "Project archive",
    tech: ["Python", "Fine-tuning", "Edge inference"],
    sections: [
      {
        title: "A bounded curriculum",
        body: [
          "PhysicsGPT is an offline AI tutor fine-tuned around the CBSE Physics curriculum. Its target environment is edge hardware, where memory and inference speed constrain the model.",
          "A subject-specific tutor needs to handle units, equations, and intermediate reasoning consistently. That makes curriculum alignment and evaluation central to the project.",
        ],
      },
      {
        title: "Engineering questions",
        body: [
          "The useful questions are concrete: can a smaller model explain a derivation, keep units consistent, and remain responsive on local hardware?",
        ],
      },
    ],
  },
  {
    slug: "complianceguard",
    title: "ComplianceGuard",
    category: "AI",
    year: "2025",
    subtitle: "Two models, one review workflow.",
    summary:
      "An assisted review workflow that separates rapid document triage from deeper audit reasoning.",
    role: "Builder",
    status: "Prototype",
    tech: ["Claude API", "Python", "OpenClaw"],
    sections: [
      {
        title: "Review pipeline",
        body: [
          "ComplianceGuard separates an initial document-triage pass from deeper reasoning with Claude. The project explores review workflows around SOC 2, HIPAA, GDPR, and ISO 27001.",
          "Splitting the workflow makes the initial pass and the detailed review separately inspectable. Findings still require the source material and a human reviewer to establish what they mean.",
        ],
      },
      {
        title: "Scope",
        body: [
          "This is a software prototype for assisted review. It does not issue certifications, establish legal compliance, or replace professional assessment.",
        ],
      },
    ],
  },
  {
    slug: "anti-sleep",
    title: "Anti-Sleep Pilot",
    category: "AI",
    year: "2026",
    subtitle: "Reading fatigue through a camera.",
    summary:
      "A computer-vision drowsiness-detection prototype built and pitched at HACKSHODH 2026.",
    role: "Builder",
    status: "Hackathon prototype",
    tech: ["Python", "OpenCV", "Computer vision"],
    sections: [
      {
        title: "Vision loop",
        body: [
          "Anti-Sleep Pilot explores real-time drowsiness detection from camera input. I built and pitched the project at HACKSHODH 2026.",
          "The task connects a stream of visual observations to a time-dependent signal. Lighting, head pose, occlusion, and camera placement all affect the reliability of that signal.",
        ],
      },
      {
        title: "Prototype boundary",
        body: [
          "The project is a hackathon prototype. It has not been validated as a safety system and should not be relied on to prevent accidents.",
        ],
      },
    ],
  },
  {
    slug: "byteforge",
    title: "ByteForge",
    category: "Community",
    year: "Ongoing",
    subtitle: "A place to build together.",
    summary:
      "A hardware and AI builder community I co-founded with Pavitra Kushwaha.",
    role: "Co-founder & VP",
    status: "Community",
    tech: ["Robotics", "Embedded systems", "Applied AI"],
    sections: [
      {
        title: "Peer-led engineering",
        body: [
          "Pavitra Kushwaha and I co-founded ByteForge. It brings students together for workshops, project sprints, and hands-on work in hardware and AI.",
          "The projects span embedded systems, robotics, and applied AI. Building with other people creates a useful feedback loop: someone tries your system, finds the part that breaks, and helps you fix it.",
        ],
      },
    ],
  },
];

const firstProjectOrder = new Map(
  [
    "orca",
    "robowars",
    "airis",
    "orbis-2045",
    "sudo",
    "whocodedmore",
    "clusterorch-gym",
    "educore",
  ].map((slug, index) => [slug, index]),
);
projects.sort(
  (left, right) =>
    (firstProjectOrder.get(left.slug) ?? 100) -
    (firstProjectOrder.get(right.slug) ?? 100),
);

const cleanText = (text) =>
  text.replace(/[\u2014\u2013]/g, ", ").replace(/\s+,/g, ",");
export const posts = writingPosts.map((post) => ({
  ...post,
  title: cleanText(post.title),
  summary: cleanText(post.summary),
  body: post.body.map(cleanText),
}));

export const workHistory = [
  {
    organization: "Vivacity",
    role: "Co-founder & CTO",
    period: "Jul 2026 - present",
    href: "/vivacity",
    description:
      "Building virtual labs for AI agents, starting with industrial robotics and experiments that can be checked against hardware.",
  },
  {
    organization: "ProLearn",
    role: "Founding Engineer",
    period: "Jun - Oct 2026",
    description:
      "Developed AI video-generation pipelines for automated content production using diffusion models.",
  },
  {
    organization: "IIT Kanpur",
    role: "AI Researcher",
    period: "Apr - Oct 2026",
    href: "/research",
    description:
      "Worked with faculty on cryptography and diffusion architectures.",
  },
  {
    organization: "ORCA",
    role: "Co-founder & CTO",
    period: "Apr - Jul 2026",
    href: "/projects/orca",
    description:
      "Built an Android agent that reached 11,000+ users before its technology was acquired.",
  },
  {
    organization: "CD Projekt Red",
    role: "Machine Learning Intern",
    period: "Feb - May 2026",
    description:
      "Developed machine-learning infrastructure, neural networks, and reinforcement-learning systems for game events under performance constraints.",
  },
  {
    organization: "ByteForge",
    role: "Co-founder",
    period: "Sep 2025 - Sep 2026",
    href: "/projects/byteforge",
    description:
      "Built a physical AI and technology community that served approximately 4,500 members.",
  },
  {
    organization: "Anduril Industries",
    role: "Firmware",
    period: "Sep 2025 - Mar 2026",
    description:
      "Worked with a senior engineer on low-level drone firmware. Technical details are confidential.",
    confidential: true,
  },
  {
    organization: "Prixx Robotics",
    role: "Lead Driver & Engineer",
    period: "Jan 2024 - Aug 2025",
    href: "/projects/robowars",
    description:
      "Won the 1.5 kg category at Battle of Robots, Russia, as lead driver and engineer.",
  },
];

export const recognition = [
  {
    title: "Uniform2Unicorn",
    detail: "1st place among 3,500+ applicants · 2026",
  },
  {
    title: "Battle of Robots, Russia",
    detail: "1.5 kg category winner · 2024",
    href: "/projects/robowars",
  },
  {
    title: "International Robowars, IIT Bombay",
    detail: "8 kg category winner · 2025",
    href: "/projects/robowars",
  },
  {
    title: "MIT Battlecode",
    detail: "1st runner-up",
  },
  {
    title: "IARC",
    detail: "Winner · 2025",
  },
  {
    title: "Emergent Ventures",
    detail: "Fellow · $10,000 grant to build Vivacity",
    href: "https://www.mercatus.org/emergent-ventures",
    logo: "emergent",
  },
  {
    title: "Mercatus Center",
    detail: "Administrator of the Emergent Ventures grant program",
    href: "https://www.mercatus.org/",
    logo: "mercatus",
  },
  {
    title: "odyssey.build",
    detail: "$15,000 grant",
    href: "https://odyssey.build/",
  },
];

export const routeList = [
  "/",
  "/vivacity",
  "/projects",
  "/research",
  "/work",
  "/writing",
  ...projects.map((p) => `/projects/${p.slug}`),
  ...posts.map((p) => `/writing/${p.slug}`),
];

// This page is intentionally omitted from navigation and the sitemap. It is a
// authenticated writing desk backed by the publishing API.
export const privateRouteList = ["/admin"];

export function routeMeta(path) {
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  const post = posts.find((p) => path === `/writing/${p.slug}`);
  const base = {
    "/": [
      "Tanish Anand",
      "Founder, engineer, and robot builder. Tanish Anand’s projects include an Android agent that reached 11,000+ users, award-winning combat robots, AI systems, and firmware.",
    ],
    "/vivacity": [
      "Vivacity",
      "Virtual labs for AI agents to test hypotheses about the physical world, starting with industrial robotics. Product description and traction figures are labeled as company-reported in a YC application.",
    ],
    "/projects": [
      "Projects",
      "Software, robotics, embedded systems, and AI projects by Tanish Anand.",
    ],
    "/research": [
      "Research",
      "Discrete text diffusion, Hindi NLP, MPC, and cryptography. Research notes by Tanish Anand.",
    ],
    "/work": [
      "Work & background",
      "Work across Vivacity, ProLearn, IIT Kanpur, ORCA, CD Projekt Red, ByteForge, Anduril, and Prixx Robotics, with dated roles and recognition.",
    ],
    "/writing": [
      "Writing",
      "Notes on research, systems, robotics, and building Vivacity.",
    ],
    "/admin": [
      "Writer desk",
      "A private editor for drafting, revising, and publishing writing.",
    ],
  };
  const meta = project
    ? [project.title, project.summary]
    : post
      ? [post.title, post.summary]
      : base[path] || ["Page not found", "This page could not be found."];
  return {
    title:
      path === "/"
        ? "Tanish Anand | Founder, engineer, robot builder"
        : `${meta[0]} | Tanish Anand`,
    description: meta[1],
  };
}
