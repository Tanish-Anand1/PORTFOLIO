export const writingPosts = [
  {
    slug: "building-vivacity",
    year: "2026",
    title: "why we started Vivacity",
    summary:
      "a robot-arm failure, a rough internal tool, and the moment a lab prototype became a company.",
    dateLabel: "Nov 2026",
    dateISO: "2026-11-14",
    body: [
      "At IIT Kanpur, I kept seeing the same expensive gap. A paper could describe a result cleanly, but turning it into a working experiment still took researchers weeks of setup, glue code, and debugging.",
      "We built a rough internal tool to shorten that loop. It helped diagnose a robot-arm failure the lab had already spent a week chasing, and researchers started using it every day. That was the signal. The useful thing was not another simulator; it was a lab where an agent could change a condition, run an experiment, and leave behind a result someone could inspect.",
      "We started Vivacity on July 10. The working beta lets a robotics team describe a setup, vary things such as mass or friction, test hundreds of movements, and preserve the world and results instead of rebuilding the experiment every time.",
      "Three customer teams are paying for Vivacity. A separate pay-as-you-go experiment produced one-time paid use, and we have a signed letter of intent. I keep customer identities, payment amounts, revenue, and the counterparty private because a clean story is not worth breaking trust.",
      "The next step is autonomous failure investigation: an agent forms a hypothesis, tests it in simulation, compares the prediction with hardware, and decides what to try next. The longer arc is scientific discovery with a tighter feedback loop between an idea and the physical world.",
    ],
  },
  {
    slug: "orca-agents-that-act",
    year: "2026",
    title: "what ORCA taught me about agents that act",
    summary:
      "11,000 users, an Android agent, and the gap between a request and a finished task.",
    dateLabel: "Jul 2026",
    dateISO: "2026-07-31",
    body: [
      "ORCA began with a simple question: what if asking your phone to do something felt like sending a message? We built an Android agent that took requests through WhatsApp and Telegram, then operated apps on the phone.",
      "More than 11,000 people used it before the technology was acquired. Afterward, I worked on bringing the core system into native food-ordering flows in the JioHotstar ecosystem.",
      "The lesson was less glamorous than the word agent. Language is the easy edge of the problem. The hard part is carrying intent through changing screens, partial failures, and real application state until the task is actually finished. That lesson now sits underneath how I think about Vivacity: an agent should not merely sound right; it should act, observe what happened, and be accountable for the result.",
    ],
  },
  {
    slug: "the-first-thing-i-built",
    year: "2025",
    title: "the first thing i built",
    summary:
      "Scratch games, broken robots, and the habit of learning by making the system answer back.",
    dateLabel: "Dec 2025",
    dateISO: "2025-12-20",
    body: [
      "I started with Scratch and a game that was far more ambitious in my head than on the screen. It barely worked. That was the point: for the first time, an idea had to survive contact with logic, timing, and all the cases I had forgotten.",
      "Robotics made that feedback physical. At IIT Bombay and later at Battle of Robots in Russia, the machine could expose a bad assumption with one hit. Motors overheated, structures bent, and weight disappeared faster than the spreadsheet promised. Every failure left evidence.",
      "The tools have changed since then, from embedded firmware to agents and research infrastructure, but the method has not. Build the smallest real thing, put it in front of the world, and let reality tell you what the idea was missing.",
    ],
  },
  {
    slug: "text-diffusion-hindi",
    year: "2026",
    title: "getting discrete diffusion to work on Hindi",
    summary:
      "notes from IIT Kanpur on tokenization, denoising, and what breaks when the language changes.",
    dateLabel: "Oct 2026",
    dateISO: "2026-10-15",
    body: [
      "At IIT Kanpur, part of my work explored diffusion architectures for language. Instead of predicting only the next token, a discrete diffusion model corrupts a sequence and learns to reconstruct it over several denoising steps.",
      "Hindi makes the quiet assumptions visible. Devanagari tokenization changes sequence length and the shape of the corruption process; a benchmark tuned around English can make the wrong model look strong. Sampling steps, token boundaries, and inference cost all have to be measured together.",
      "I treated the work as research, not a finished claim. The useful result was a sharper map of where the comparison breaks and what a fairer Hindi evaluation would need to control.",
    ],
  },
  {
    slug: "byteforge",
    year: "2026",
    title: "ByteForge was a place to start building",
    summary:
      "a physical-AI community, roughly 4,500 members, and the shortest path from curiosity to a first build.",
    dateLabel: "Sep 2026",
    dateISO: "2026-09-30",
    body: [
      "ByteForge started because too many people around me wanted to build robots and AI systems but had nowhere to begin without pretending they already knew everything.",
      "We grew it into a physical-AI and technology community of roughly 4,500 members, officially affiliated with Hack Club. Workshops and build sprints helped, but the best moments were smaller: someone wiring a board for the first time, another person finding the bug, and a project finally moving off the slide deck.",
      "Community is useful when it lowers the distance between curiosity and evidence. ByteForge gave people peers, tools, and a reason to ship the first rough version.",
    ],
  },
];
