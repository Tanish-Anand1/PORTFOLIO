import { writingPosts } from "../content/writing.js";

export const site = {
  name: "Tanish Anand",
  url: "https://tanishanand.com",
  email: "tanish@tryvivacity.com",
  emailUrl: "mailto:tanish@tryvivacity.com",
  booking: "https://cal.com/tanishanand/meet",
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
    "https://cal.com/tanishanand/meet",
    "https://github.com/Tanish-Anand1",
    "https://linkedin.com/in/tanish-anand24",
    "https://x.com/sullaxive",
    "https://tryvivacity.com/",
    "https://demo.tryvivacity.com/workspace",
  ],
};

export const vivacityLead = "We build virtual labs where AI agents help robotics teams test hypotheses about the physical world.";

export const researchLinks = {
  github: "https://github.com/Vivacity-Super-Intelligence/vivacity-research-artifacts",
  doi: "https://doi.org/10.5281/zenodo.24635552",
};

export const homepageExperience = ["emergent-ventures", "anduril", "cd-projekt-red", "prixx-robotics", "iit-kanpur"];

export const experiences = [
  {
    organization: "Emergent Ventures",
    id: "emergent-ventures",
    logo: "emergent",
    role: "Fellow",
    description: "$11K grant to build Vivacity.",
    work: [
      "I received an Emergent Ventures fellowship and an $11K grant to build Vivacity. The work the grant supports is a virtual lab where AI agents can run and inspect experiments, starting with industrial robotics.",
    ],
    links: [
      ["Emergent Ventures at the Mercatus Center", "https://www.mercatus.org/emergent-ventures"],
      ["Read about Vivacity", "/vivacity"],
    ],
  },
  {
    organization: "ProLearn",
    id: "prolearn",
    logo: "prolearn",
    role: "Founding Engineer",
    description:
      "Developed AI video-generation pipelines for automated content production using diffusion models.",
    work: [
      "As a founding engineer, I built video-generation pipelines around diffusion models for automated content production. My work was the pipeline that connected model generation to the videos ProLearn needed to produce.",
    ],
  },
  {
    organization: "IIT Kanpur",
    id: "iit-kanpur",
    logo: "iitk",
    role: "Research fellow",
    description:
      "Worked with faculty on cryptography and diffusion architectures.",
    work: [
      "I worked with faculty on cryptography and diffusion architectures. One thread looked at discrete diffusion for Hindi text and what a fair comparison with next-token models needs to account for, from tokenization to sampling cost.",
    ],
    links: [["My note on Hindi text diffusion", "/writing/text-diffusion-hindi"]],
  },
  {
    organization: "ORCA",
    id: "orca",
    role: "Co-founder & CTO",
    description:
      "Built an Android agent that reached 11,000+ users before its technology was acquired.",
    work: [
      "I co-founded ORCA and built an Android agent that took requests through WhatsApp and Telegram and acted on them in apps. It reached more than 11,000 users before its technology was acquired.",
      "After the acquisition, I worked on integrating the core technology into food-ordering flows in the JioHotstar ecosystem.",
    ],
    links: [["ORCA project", "/projects/orca"], ["What ORCA taught me", "/writing/orca-agents-that-act"]],
  },
  {
    organization: "CD Projekt RED",
    id: "cd-projekt-red",
    logo: "cdprojektred",
    role: "Machine Learning Intern",
    description:
      "Built machine-learning infrastructure for in-game events and physics.",
    work: [
      "I built machine-learning infrastructure and developed neural networks and reinforcement-learning systems to control in-game events. The work focused on keeping game physics and player behavior stable within the game’s performance limits.",
    ],
  },
  {
    organization: "ByteForge",
    id: "byteforge",
    role: "Co-founder",
    description:
      "Built a physical AI and technology community that served approximately 4,500 members.",
    work: [
      "I co-founded ByteForge, a student community focused on physical AI and technology. We built a place for students to work on robotics, embedded systems, and applied AI together. The community grew to roughly 4,500 members and became affiliated with Hack Club.",
    ],
    links: [["ByteForge project", "/projects/byteforge"], ["The Execron 1.0 story", "/writing/byteforge-execron-1"]],
  },
  {
    organization: "Anduril",
    id: "anduril",
    logo: "anduril",
    role: "Firmware",
    description:
      "Firmware collaboration.",
    work: [
      "I collaborated with a senior Anduril engineer on low-level firmware and hardware–software integration. The project’s implementation details are confidential.",
    ],
  },
  {
    organization: "Prixx Robotics",
    id: "prixx-robotics",
    logo: "prixx",
    role: "Lead Driver & Engineer",
    description:
      "Lead engineer and driver in combat robotics.",
    work: [
      "I worked as lead engineer and driver with Prixx Robotics. I helped design and build combat robots, then drove and supported them at events. Rudra is the 1.5 kg robot shown in my build archive.",
    ],
    links: [["Robowars project and photos", "/projects/robowars"], ["Team Prixx", "https://www.prixxworks.com/robowars"]],
  },
];

export const recognition = [
  {
    title: "Uniform2Unicorn",
    detail: "1st place among 3,500+ applicants · 2026",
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
    title: "AIBOOMI & Agent Arena Bangalore",
    detail: "Winner · 2026",
  },
  {
    title: "International Olympiad in Artificial Intelligence",
    detail: "Mention · 2025",
  },
  {
    title: "International Computer Science Olympiad",
    detail: "2nd place",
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

export const programs = [
  {
    title: "Forge Residency",
    detail: "Selective residency for technical and contrarian founders",
  },
  {
    title: "Invention by NoveltyHQ",
    detail: "30-day hacker house",
  },
  {
    title: "YC Startup School",
    detail: "India and Paris",
  },
  {
    title: "SIIC, IIT Kanpur",
    detail: "Selected for incubation · declined",
  },
];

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
    subtitle: "Combat robotics with Prixx Robotics.",
    summary: "Lead engineer and driver at Prixx Robotics.",
    role: "Lead engineer and driver",
    tech: ["Robotics"],
    sections: [
      {
        title: "Competition results",
        body: [
          "I won in the 8 kg class at IIT Bombay, the 30 kg class at IIT Kanpur, and the 1.5 kg class in Russia. I was the youngest winner in each of those classes. At Exuberance, our 8 kg robot beat a 20 kg robot.",
        ],
      },
    ],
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
    subtitle: "Bare-metal flight-computer firmware.",
    summary:
      "Bare-metal STM32F405 flight-computer firmware integrating onboard sensors for rocket avionics.",
    role: "Builder",
    status: "Project",
    tech: ["STM32F405", "Bare metal", "Sensors", "Rocket avionics"],
    sections: [
      {
        title: "The hardware boundary",
        body: [
          "I developed bare-metal firmware on the STM32F405 and integrated the onboard sensors used by a rocket-avionics stack.",
          "The work lives where clean software assumptions meet noisy measurements, strict timing, and hardware that does not care about your abstraction layer.",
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
    subtitle: "A learning device that works off-grid.",
    summary:
      "A solar-powered, offline AI learning device using Raspberry Pi and a quantized language model.",
    role: "Builder",
    status: "Project",
    tech: ["Raspberry Pi", "Quantized language model", "Solar power"],
    sections: [
      {
        title: "Built for the absence of infrastructure",
        body: [
          "EduCore combines a Raspberry Pi, solar power, and a quantized language model so the learning device can work without a reliable internet connection.",
          "The constraint is the whole machine: inference, energy, and the learning experience all have to fit inside the same small hardware budget.",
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
      "A physical AI and technology community I co-founded, now connecting roughly 4,500 builders and officially affiliated with Hack Club.",
    role: "Co-founder",
    status: "Community",
    tech: ["Robotics", "Embedded systems", "Applied AI"],
    sections: [
      {
        title: "Peer-led engineering",
        body: [
          "I co-founded ByteForge to give young builders a place to stop talking about hardware and start making it. The community grew to roughly 4,500 members and became officially affiliated with Hack Club.",
          "The work spans embedded systems, robotics, and applied AI. The useful part is not the member count; it is the moment someone arrives with an idea and leaves with a first build that actually runs.",
        ],
      },
    ],
  },
];

export const posts = writingPosts;

export const routeList = [
  "/", "/vivacity", "/projects", "/work", "/writing", "/orbit",
  ...experiences.map((item) => `/work/${item.id}`),
  ...projects.map((project) => `/projects/${project.slug}`),
  ...posts.map((post) => `/writing/${post.slug}`),
];

export const privateRouteList = ["/admin"];

export function routeMeta(path) {
  const project = projects.find((item) => path === `/projects/${item.slug}`);
  const post = posts.find((item) => path === `/writing/${item.slug}`);
  const experience = experiences.find((item) => path === `/work/${item.id}`);
  const base = {
    "/": ["Tanish Anand | Vivacity co-founder and CTO", "Tanish Anand is the co-founder and CTO of Vivacity, which builds virtual labs for AI agents and robotics teams. Explore his projects, experience, and writing."],
    "/vivacity": ["Vivacity", "Register a robot, commit a prediction, and test it against simulation traces with Vivacity."],
    "/projects": ["Projects", "Robotics, community, and agent projects by Tanish Anand."],
    "/work": ["Experiences", "Tanish Anand’s experience in robotics, machine learning, engineering, and research."],
    "/writing": ["Writing", "Essays, project notes, and the Bangalore diary."],
    "/orbit": ["Orbital sandbox", "An interactive two-body orbital simulation that runs in the browser."],
    "/admin": ["Writer desk", "A private editor for drafting and revising writing."],
  };
  const [title, description] = project ? [project.title, project.summary]
    : post ? [post.title, post.summary]
    : experience ? [experience.organization, experience.description]
    : base[path] || ["Page not found", "This page could not be found."];
  return { title: path === "/" ? title : `${title} | Tanish Anand`, description };
}
