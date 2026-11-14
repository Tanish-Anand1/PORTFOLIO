import { useEffect, useState } from "react";
import OrbitSimulation from "./OrbitSimulation.jsx";
import AgentRunDemo from "./AgentRunDemo.jsx";
import { site, projects, posts, workHistory, recognition, routeMeta } from "./content.js";
import { Brand, CompanyText } from "./Brand.jsx";

const emptyWriterContent = { posts: [], deletedSlugs: [], updatedAt: null };

function combinePosts(publishedPosts, writerContent) {
  const managedPosts = Array.isArray(writerContent.posts) ? writerContent.posts : [];
  const deletedSlugs = new Set(writerContent.deletedSlugs || []);
  const managedBySlug = new Map(managedPosts.map((post) => [post.slug, post]));
  const publishedSlugs = new Set(publishedPosts.map((post) => post.slug));
  return [
    ...managedPosts.filter((post) => !publishedSlugs.has(post.slug) && !deletedSlugs.has(post.slug)),
    ...publishedPosts
      .filter((post) => !deletedSlugs.has(post.slug))
      .map((post) => managedBySlug.get(post.slug) || post),
  ];
}

function postHref(post) {
  return posts.some((item) => item.slug === post.slug) ? `/writing/${post.slug}` : `/writing/live/${post.slug}`;
}

async function writerRequest(url, options = {}, timeoutMs = 30_000) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error("This is taking too long. Refresh Writing to check whether it published before trying again.");
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

function Arrow({ external = false }) {
  return (
    <span aria-hidden="true" className="arrow">
      {external ? "↗" : "→"}
    </span>
  );
}
function External({ href, children, className = "" }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      <CompanyText>{children}</CompanyText>
      <Arrow external />
    </a>
  );
}

function Shell({ path, children, activePosts = posts }) {
  const nav = [
    ["/", "Home"],
    ["/projects", "Projects"],
    ["/research", "Research"],
    ["/writing", "Writing"],
  ];
  return (
    <div className="site-shell">
      {path !== "/admin" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(path, activePosts)) }}
        />
      )}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="/" aria-label="Tanish Anand, home">
          ta<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          {nav.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={
                (href === "/" ? path === "/" : path.startsWith(href))
                  ? "page"
                  : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href={site.emailUrl}>
          Say hello <Arrow external />
        </a>
      </header>
      <main id="main" tabIndex="-1">
        {children}
      </main>
      <footer className="site-footer">
        <a href="/">Tanish Anand</a>
        <div>
          <a href={site.github} target="_blank" rel="noreferrer">
            <Brand name="github">GitHub</Brand> <Arrow external />
          </a>
          <a href={site.twitter} target="_blank" rel="noreferrer">
            <Brand name="x">X</Brand> <Arrow external />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            <Brand name="linkedin">LinkedIn</Brand> <Arrow external />
          </a>
          <a href={site.booking} target="_blank" rel="noreferrer">
            <Brand name="cal">Book a call</Brand> <Arrow external />
          </a>
          <a href={site.emailUrl}>
            Email <Arrow external />
          </a>
        </div>
      </footer>
    </div>
  );
}

function schemaFor(path, activePosts = posts) {
  const meta = routeMeta(path);
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Tanish Anand", item: site.url },
  ];
  if (path !== "/") crumbs.push({ "@type": "ListItem", position: 2, name: meta.title.split(" | ")[0], item: `${site.url}${path}` });
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: meta.title,
    description: meta.description,
    url: `${site.url}${path === "/" ? "/" : path}`,
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    author: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: `${site.url}/`,
      email: site.email,
      sameAs: site.sameAs,
    },
    relatedLink: site.metadataLinks,
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: crumbs },
  };
  if (path === "/vivacity") {
    schema.mainEntity = {
      "@type": "TechArticle",
      headline: "Vivacity: virtual labs for industrial robotics",
      description: meta.description,
      author: { "@type": "Person", name: site.name, url: site.url },
      about: ["industrial robotics", "robot simulation", "AI agents", "physical experiments"],
    };
  }
  const post = activePosts.find(
    (item) => path === `/writing/${item.slug}` || path === `/writing/live/${item.slug}`,
  );
  if (post) {
    schema["@type"] = "BlogPosting";
    schema.headline = post.title;
    schema.datePublished = post.dateISO;
    schema.author = { "@type": "Person", name: site.name, url: site.url };
  }
  const project = projects.find((item) => path === `/projects/${item.slug}`);
  if (project) {
    schema["@type"] = "CreativeWork";
    schema.headline = project.title;
    schema.author = { "@type": "Person", name: site.name, url: site.url };
  }
  return schema;
}

function Home() {
  return (
    <>
      <section className="intro">
        <h1>
          Tanish Anand<span className="name-period">.</span>
        </h1>
        <p style={{ fontStyle: "italic", color: "var(--muted)", margin: "-0.5rem 0 1.5rem 0" }}>
          Against the whole world.
        </p>
        <p className="intro-lead">
          <CompanyText>
            I work at the intersection of AI, simulation, research, and education.
          </CompanyText>
        </p>
        <p className="intro-secondary">
          <CompanyText>
            Founder, engineer, and robot builder. Currently building <a href="/vivacity">Vivacity</a>.
          </CompanyText>
        </p>
      </section>
      <section className="highlights" aria-label="Selected work and recognition">
        <a className="highlight" href="https://www.mercatus.org/emergent-ventures" target="_blank" rel="noreferrer">
          <Brand name="emergent">Emergent Ventures</Brand>
          <span className="highlight-detail">Fellow · $10,000 grant to build Vivacity</span>
          <Arrow external />
        </a>
        <a className="highlight" href="/work#cd-projekt-red">
          <strong>CD Projekt RED</strong>
          <span className="highlight-detail">Machine learning internship</span>
          <Arrow />
        </a>
        <a className="highlight" href="/work#anduril">
          <Brand name="anduril">Anduril</Brand>
          <span className="highlight-detail">Firmware collaboration · details confidential</span>
          <Arrow />
        </a>
        <div className="grant-attribution" aria-label="Grant program and administrator">
          <span className="grant-attribution-label">Grant program</span>
          <a href="https://www.mercatus.org/emergent-ventures" target="_blank" rel="noreferrer" aria-label="Emergent Ventures official page (opens in a new tab)">
            <Brand name="emergent">Emergent Ventures</Brand>
          </a>
          <span className="grant-attribution-separator" aria-hidden="true">·</span>
          <span className="grant-attribution-label">Administered by</span>
          <a href="https://www.mercatus.org/" target="_blank" rel="noreferrer" aria-label="Mercatus Center official page (opens in a new tab)">
            <Brand name="mercatus">Mercatus Center</Brand>
          </a>
        </div>
        <a className="quiet-link background-link" href="/work">
          Work & background <Arrow />
        </a>
      </section>
      <section className="home-vivacity">
        <div className="section-title">
          <h2>
            <a href="/vivacity">
              <Brand name="vivacity">Vivacity</Brand>
            </a>
          </h2>
          <span className="mono">Building now</span>
        </div>
        <p className="section-description">
          <CompanyText>
            I’m building virtual labs for AI agents to test hypotheses about
            the physical world, starting with industrial robotics.
          </CompanyText>
        </p>
        <OrbitSimulation compact />
        <a className="text-link" href="/vivacity">
          Inside the runtime <Arrow />
        </a>
        <p className="home-proof-note">
          Run a short, inspectable policy example in the browser. The physics
          executes here; the agent policy is illustrative, not production AI.
        </p>
        <a className="text-link" href="/vivacity#playground">
          Explore the orbital model <Arrow />
        </a>
        <a className="text-link" href="/vivacity#agent-run">
          Run the short agent example <Arrow />
        </a>
      </section>
      <section className="home-projects">
        <div className="section-title">
          <h2>Selected projects</h2>
          <a className="quiet-link" href="/projects">
            All projects <Arrow />
          </a>
        </div>
        <div className="selected-grid">
          {["orca", "robowars"].map((slug) => {
            const p = projects.find((item) => item.slug === slug);
            return (
              <a className="selected-project" key={slug} href={`/projects/${slug}`}>
                {p.image && <div className="project-image">
                  <img src={p.image} alt={p.alt} loading="lazy" width="720" height="450" />
                </div>}
                <div className="project-title">
                  <h3>{p.title}</h3>
                  <Arrow />
                </div>
                <p><CompanyText>{p.summary}</CompanyText></p>
              </a>
            );
          })}
        </div>
      </section>
      <section className="home-writing">
        <div className="section-title">
          <h2>Writing</h2>
          <a className="quiet-link" href="/writing">
            All notes <Arrow />
          </a>
        </div>
        {posts
          .filter((p) => ["text-diffusion-hindi", "osiris-camera-ingest"].includes(p.slug))
          .map((post) => (
            <a className="note-row" href={`/writing/${post.slug}`} key={post.slug}>
              <span>{post.title}</span>
              <span className="mono">
                {post.year}
                <Arrow />
              </span>
            </a>
          ))}
      </section>
      <p className="closing-note">
        <CompanyText>
          If you’re working on simulation, embodied intelligence, or something
          difficult in between, <a href={site.emailUrl}>I’d like to hear about it.</a>
        </CompanyText>
      </p>
      <div className="contact-links">
        <a href={site.emailUrl}>{site.email}</a>
        <External href={site.booking}>
          <Brand name="cal">Book a call</Brand>
        </External>
        <External href={site.twitter}>
          <Brand name="x">X</Brand>
        </External>
        <External href={site.linkedin}>
          <Brand name="linkedin">LinkedIn</Brand>
        </External>
      </div>
    </>
  );
}

function PageHeader({ back = "/", backLabel = "Home", title, children, meta }) {
  return (
    <header className="page-heading">
      <a className="back-link" href={back}>
        ← {backLabel}
      </a>
      <h1>{title}</h1>
      {meta && (
        <p className="page-meta mono">
          <CompanyText>{meta}</CompanyText>
        </p>
      )}
      {children && <div className="page-lead">{children}</div>}
    </header>
  );
}

function Vivacity() {
  return (
    <>
      <PageHeader
        title={<Brand name="vivacity">Vivacity</Brand>}
        meta="Co-founder & CTO / 2026 to present"
      >
        <p>
          <CompanyText>
            Virtual labs where AI agents test hypotheses about the physical
            world, starting with industrial robotics.
          </CompanyText>
        </p>
      </PageHeader>
      <div className="page-links">
        <External href={site.vivacity}>Visit Vivacity</External>
        <a href="#agent-run">
          Run the example <Arrow />
        </a>
        <a href="#traction">
          Early progress <Arrow />
        </a>
      </div>
      <article className="article-body">
        <section>
          <h2>Experiments for industrial robotics</h2>
          <p>
            <CompanyText>
              An agent can investigate why a robot fails, change conditions
              such as payload or friction, run alternative movements in
              simulation, and compare predictions with measurements from
              hardware. We’re building this with Aditya Bhatia and Pavitra
              Kushwaha.
            </CompanyText>
          </p>
          <p>
            <CompanyText>
              The beta preserves experiment state so a team can compare runs
              without rebuilding the setup each time. Our next step is more
              autonomous failure investigation, validated against physical
              hardware.
            </CompanyText>
          </p>
          <p>
            <CompanyText>
              The starting point is practical: a robot task, variables the team
              can change, and a way to compare what the simulation predicted
              with what the hardware did.
            </CompanyText>
          </p>
        </section>
        <section className="runtime-contract">
          <h2>The execution loop</h2>
          <p>
            <CompanyText>
              A branch starts from a parent state. Actions produce a trajectory;
              checks determine which outcomes can be committed.
            </CompanyText>
          </p>
          <div className="contract-chain" aria-label="Runtime flow">
            <span>World state</span>
            <b aria-hidden="true">→</b>
            <span>Action</span>
            <b aria-hidden="true">→</b>
            <span>Branches</span>
            <b aria-hidden="true">→</b>
            <span>Verify</span>
            <b aria-hidden="true">→</b>
            <span>Commit</span>
          </div>
          <pre>
            <code>{`world = create(spec)
state = world.observe()

branch = world.fork()
branch.act(action)
trace = branch.simulate(horizon)
report = branch.verify(constraints)

if report.passed:
    world.commit(branch)`}</code>
          </pre>
          <p className="caption">
            <CompanyText>
              Conceptual interface based on Vivacity’s public runtime contract.
            </CompanyText>
          </p>
        </section>
      </article>
      <article className="article-body">
        <section id="traction">
          <h2>Early progress</h2>
          <p className="work-role">YC application / company-reported</p>
          <p>
            The application describes subscription use, a separate pay-as-you-go
            experiment, and a signed letter of intent.
          </p>
          <p>
            Customer counts and financial details are kept private. The LOI
            counterparty is not named.
          </p>
        </section>
      </article>
      <AgentRunDemo />
      <section id="playground" className="playground-section">
        <p className="experiment-kicker mono">
          Vivacity / Research experiments / 001
        </p>
        <h2>Orbital dynamics workbench.</h2>
        <p className="section-description">
          <CompanyText>
            Apply an impulse, inspect the trajectory, and compare
            counterfactuals. Verify the physics before promoting a branch.
          </CompanyText>
        </p>
        <OrbitSimulation />
        <details className="model-details">
          <summary>Model, units & constraints</summary>
          <div>
            <p>
              <CompanyText>
                This local example integrates Newtonian two-body motion with
                velocity Verlet. The gravitational parameter μ and central-body
                radius R are both 1. The initial orbital radius is 1.8 R, with
                circular speed √(μ/r).
              </CompanyText>
            </p>
            <p>
              <CompanyText>
                Each branch is simulated for up to 20 dimensionless time units
                at Δt = 0.0125. Integration stops if the body intersects the
                central surface. The model excludes drag, perturbations, and
                multi-body interactions.
              </CompanyText>
            </p>
            <p>
              <CompanyText>
                Verification checks negative specific energy, analytic periapsis
                above 1 R, and maximum absolute energy drift below 0.001. Commit
                promotes the simulated endpoint. Rollback restores the previous
                parent. Reset restores the initial circular orbit.
              </CompanyText>
            </p>
          </div>
        </details>
      </section>
      <article className="article-body">
        <section>
          <h2>State, observations, and rendering</h2>
          <p>
            <CompanyText>
              A world state needs enough information to continue execution. In
              the orbital example, that is position and velocity under a fixed
              gravitational model. An observation reads some view of that state;
              the diagram is one such view.
            </CompanyText>
          </p>
          <p>
            <CompanyText>
              Keeping these concerns separate lets an agent inspect quantities
              directly. A planning loop can compare energy or clearance without
              rendering a frame. Rendering becomes useful when a person or a
              vision model needs to see the result.
            </CompanyText>
          </p>
        </section>
        <section>
          <h2>Routing an execution</h2>
          <p>
            <CompanyText>
              Vivacity’s public architecture puts a router behind the runtime
              contract. Its backend families include exact physics, scientific
              solvers, robotics simulators, learned world models, game engines,
              and private domain backends.
            </CompanyText>
          </p>
          <div className="backend-list">
            <div>
              <h3>Physics & scientific solvers</h3>
              <p>
                <CompanyText>
                  Domains with explicit laws, numerical methods, and quantities
                  that can be checked.
                </CompanyText>
              </p>
            </div>
            <div>
              <h3>Robotics & interactive environments</h3>
              <p>
                <CompanyText>
                  Contact, kinematics, sensors, geometry, and actions inside an
                  environment.
                </CompanyText>
              </p>
            </div>
            <div>
              <h3>Learned world models</h3>
              <p>
                <CompanyText>
                  Predicted observations and transitions, with model uncertainty
                  carried into the decision.
                </CompanyText>
              </p>
            </div>
          </div>
          <p>
            <CompanyText>
              The design question is which execution semantics a branch needs:
              what state the backend accepts, what an action means, and what
              guarantees accompany its output.
            </CompanyText>
          </p>
        </section>
        <section>
          <h2>Verification belongs in the loop</h2>
          <p>
            <CompanyText>
              Checks depend on the domain. The orbit above uses energy and
              periapsis. Other environments need their own constraints, units,
              tolerances, and failure conditions.
            </CompanyText>
          </p>
          <p>
            <CompanyText>
              A fork keeps the original world available while an alternative is
              evaluated. A failed branch can be discarded or revised. A passing
              branch can become the new state. This makes the consequence of
              each decision inspectable.
            </CompanyText>
          </p>
        </section>
        <section>
          <h2>Working on the runtime</h2>
          <p>
            <CompanyText>
              The next product step is more autonomous investigation of robot
              failures, with simulation results compared against physical
              hardware.
            </CompanyText>
          </p>
          <External
            href={site.vivacityDemo}
            className="text-link"
          >
            Open the public workspace
          </External>
        </section>
        <aside className="sources">
          <h2>Technical context</h2>
          <p>
            <CompanyText>
              Product description and interface:{" "}
              <External href={site.vivacity}>Vivacity</External>.
              The embedded model is an independent browser implementation of the
              branching workflow. Backend categories describe the public
              architecture, without asserting that each named provider is
              integrated.
            </CompanyText>
          </p>
        </aside>
      </article>
    </>
  );
}

function ProjectIndex() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const visible = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      `${p.title} ${p.summary} ${p.tech.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeader title="Projects">
        <p>
          <CompanyText>
            Software, machines, and a few things that meet in the middle.
          </CompanyText>
        </p>
      </PageHeader>
      <a className="vivacity-index-link" href="/vivacity">
        <Brand name="vivacity">Vivacity</Brand>
        <span>Virtual labs for industrial robotics</span>
        <Arrow />
      </a>
      <div className="project-tools">
        <div className="filter-list" role="group" aria-label="Filter projects">
          {["All", "AI", "Systems", "Hardware", "Community"].map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search-label">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            placeholder="Find a project…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <p className="result-count mono" role="status">
        <CompanyText>
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </CompanyText>
      </p>
      <div className="project-index">
        {visible.map((p) => (
          <a
            href={`/projects/${p.slug}`}
            className="index-project"
            key={p.slug}
          >
            <span className="index-year mono">{p.year}</span>
            <div>
              <h2>{p.title}</h2>
              <p>
                <CompanyText>{p.summary}</CompanyText>
              </p>
              <span className="tech-line">
                <CompanyText>{p.tech.join(" / ")}</CompanyText>
              </span>
            </div>
            <Arrow />
          </a>
        ))}
      </div>
      {!visible.length && (
        <div className="empty-state">
          <h2>No matching projects</h2>
          <p>
            <CompanyText>
              Try a project name, a tool, or another category.
            </CompanyText>
          </p>
          <button
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <aside className="earlier-projects">
        <h2>Earlier experiments</h2>
        <p>
          <CompanyText>
            D2AR and LumenSeed.
          </CompanyText>
        </p>
        <External href={site.github}>More on GitHub</External>
      </aside>
    </>
  );
}

function ProjectPage({ project: p }) {
  return (
    <>
      <PageHeader
        back="/projects"
        backLabel="Projects"
        title={p.title}
        meta={`${p.role} / ${p.year}`}
      >
        <p>
          <CompanyText>{p.subtitle}</CompanyText>
        </p>
      </PageHeader>
      <div className="project-facts">
        <span>{p.status}</span>
        <span>
          <CompanyText>{p.tech.join(" / ")}</CompanyText>
        </span>
      </div>
      {p.image && (
        <figure className="case-image">
          <img
            src={p.image}
            alt={p.alt}
            width="1080"
            height={p.slug === "osiris" ? "608" : "810"}
          />
          <figcaption>
            {p.slug === "osiris"
              ? "ARGUS interface capture from the project archive."
              : "A combat robot from the build archive."}
          </figcaption>
        </figure>
      )}
      <article className="article-body">
        {p.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.body.map((paragraph, i) => (
              <p key={i}>
                <CompanyText>{paragraph}</CompanyText>
              </p>
            ))}
          </section>
        ))}
        {p.gallery && (
          <div className="project-gallery">
            {p.gallery.map((src, i) => (
              <figure key={src}>
                <img
                  src={src}
                  alt={
                    [
                      "Early combat-robot concept",
                      "Robot assembly on a workshop floor",
                      "Robots in a competition arena",
                      "Robotics team beside the arena",
                    ][i]
                  }
                  width="720"
                  height="540"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        )}
        {p.link && (
          <External href={p.link} className="text-link">
            Open {p.title}
          </External>
        )}
        {p.relatedPost && (
          <a className="text-link" href={`/writing/${p.relatedPost}`}>
            Read the engineering note <Arrow />
          </a>
        )}
        <div className="article-end">
          <a href="/projects">← All projects</a>
        </div>
      </article>
    </>
  );
}

function Research() {
  return (
    <>
      <PageHeader title="Research">
        <p>
          <CompanyText>
            Language models, private computation, and environments that agents
            can reason through.
          </CompanyText>
        </p>
      </PageHeader>
      <div className="research-affiliation">
        <Brand name="iitk">IIT Kanpur</Brand>
        <span>Research Fellow</span>
      </div>
      <article className="article-body">
        <section>
          <h2>Discrete diffusion for language</h2>
          <p>
            <CompanyText>
              My work explores discrete text diffusion and Hindi NLP, including
              comparisons of SEDD and LLaDA-style models with autoregressive
              language models.
            </CompanyText>
          </p>
          <p>
            <CompanyText>
              The questions start with representation: how Devanagari is
              tokenized, how corruption changes a sequence, and how denoising
              behavior shifts across languages. Comparing model families also
              means accounting for sampling steps, tokenization, and inference
              cost.
            </CompanyText>
          </p>
          <a className="text-link" href="/writing/text-diffusion-hindi">
            Read my Hindi diffusion note <Arrow />
          </a>
        </section>
        <section>
          <h2>MPC & cryptography</h2>
          <p>
            <CompanyText>
              I’m a Research Fellow at IIT Kanpur, working on MPC and
              cryptography under Prof. Adithya Vadapalli.
            </CompanyText>
          </p>
          <p>
            <CompanyText>
              Secure multi-party computation studies how parties can compute a
              joint function while controlling what is revealed about their
              inputs. The interesting boundaries sit in the protocol, the threat
              model, and the cost of communication.
            </CompanyText>
          </p>
          <External href="https://www.iitk.ac.in/">IIT Kanpur</External>
        </section>
        <section>
          <h2>Simulation infrastructure</h2>
          <p>
            <CompanyText>
              At Vivacity, I work on the runtime connecting agents to executable
              environments. State, branching, and domain-specific verification
              are central to that work.
            </CompanyText>
          </p>
          <a className="text-link" href="/vivacity">
            Inside Vivacity <Arrow />
          </a>
        </section>
        <section className="reading-list">
          <h2>Papers behind the work</h2>
          <p>
            <CompanyText>
              Background reading for the model families above.
            </CompanyText>
          </p>
          <a
            href="https://arxiv.org/abs/2310.16834"
            target="_blank"
            rel="noreferrer"
          >
            <strong>
              Discrete Diffusion Modeling by Estimating the Ratios of the Data
              Distribution
            </strong>
            <span>Aaron Lou, Chenlin Meng, Stefano Ermon / ICML 2024</span>
            <p>
              <CompanyText>
                Introduces score entropy for learning discrete diffusion models.
              </CompanyText>
            </p>
          </a>
          <a
            href="https://arxiv.org/abs/2502.09992"
            target="_blank"
            rel="noreferrer"
          >
            <strong>Large Language Diffusion Models</strong>
            <span>Shen Nie et al. / 2025</span>
            <p>
              <CompanyText>
                LLaDA models language through a masking process and learned
                token prediction.
              </CompanyText>
            </p>
          </a>
        </section>
      </article>
    </>
  );
}

function Work() {
  return (
    <>
      <PageHeader title="Work & background">
        <p>
          <CompanyText>
            AI research, open-source systems, and hardware.
          </CompanyText>
        </p>
      </PageHeader>
      <article className="article-body work-body">
        {workHistory.map((item) => (
          <section
            key={item.organization}
            id={item.organization === "Anduril Industries" ? "anduril" : item.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
          >
            <h2>
              {item.href ? <a href={item.href}>{item.organization}</a> : item.organization}
            </h2>
            <p className="work-role">
              <CompanyText>{item.role} / {item.period}</CompanyText>
            </p>
            <p><CompanyText>{item.description}</CompanyText></p>
            {item.confidential && (
              <p className="work-role">Further technical details are confidential.</p>
            )}
          </section>
        ))}
        <section id="recognition">
          <h2>Recognition</h2>
          {recognition.map((item) => {
            const label = item.logo ? <Brand name={item.logo}>{item.title}</Brand> : item.title;
            const title = item.href ? (
              item.href.startsWith("/") ? (
                <a href={item.href}>{label}</a>
              ) : (
                <a href={item.href} target="_blank" rel="noreferrer">{label}</a>
              )
            ) : label;
            return (
              <p key={`${item.title}-${item.detail}`}>
                {title}: <CompanyText>{item.detail}</CompanyText>
              </p>
            );
          })}
          <p className="caption">
            Grant support is recognition and is separate from company revenue.
          </p>
        </section>
      </article>
    </>
  );
}
function Writing({ activePosts }) {
  const orderedPosts = [...activePosts].sort((a, b) => {
    if (a.slug === "byteforge-execron-1") return -1;
    if (b.slug === "byteforge-execron-1") return 1;
    return 0;
  });

  return (
    <>
      <PageHeader title="Writing">
        <p>
          <CompanyText>
            Research notes, engineering problems, and the occasional detour.
          </CompanyText>
        </p>
      </PageHeader>
      <div className="writing-index">
        {orderedPosts.map((post) => (
          <a href={postHref(post)} key={post.slug}>
            <time className="mono" dateTime={post.dateISO}>
              {post.dateLabel}
            </time>
            <h2>
              {post.title}
              <Arrow />
            </h2>
            <p>
              <CompanyText>{post.summary}</CompanyText>
            </p>
          </a>
        ))}
      </div>
    </>
  );
}

function emptyDraft() {
  return {
    slug: "",
    title: "",
    summary: "",
    dateISO: new Date().toISOString().slice(0, 10),
    body: "",
    images: [],
  };
}

function WriterDesk({ activePosts, onContentChange }) {
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [notice, setNotice] = useState("Pick a post, or start a new one.");
  const [session, setSession] = useState({ checking: true, configured: false, authenticated: false });
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(false);
  const canSave =
    draft.slug.trim().length > 0 &&
    draft.title.trim().length > 0 &&
    draft.summary.trim().length > 0 &&
    draft.dateISO.length === 10 &&
    draft.body.trim().length > 0;

  function pickPost(post) {
    setSelectedSlug(post.slug);
    setDraft({
      slug: post.slug,
      title: post.title,
      summary: post.summary,
      dateISO: post.dateISO,
      body: post.body.join("\n\n"),
      images: post.media?.images || [],
    });
    setRemoving(false);
    setNotice(post.managed ? "Editing a post from the live writer desk." : "Editing a site post. Saving replaces it live.");
  }

  function startNew() {
    setSelectedSlug(null);
    setDraft(emptyDraft());
    setRemoving(false);
    setNotice("New post. Keep the slug short and lowercase.");
  }

  function updateDraft(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  useEffect(() => {
    let current = true;
    writerRequest("/api/admin/session", {}, 12_000)
      .then(async (response) => ({ ok: response.ok, body: await response.json() }))
      .then(({ ok, body }) => {
        if (current) setSession({ checking: false, configured: Boolean(body.configured), authenticated: ok && Boolean(body.authenticated) });
      })
      .catch(() => {
        if (current) setSession({ checking: false, configured: false, authenticated: false });
      });
    return () => { current = false; };
  }, []);

  async function signIn(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("Checking the key…");
    try {
      const response = await writerRequest("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not sign in.");
      setPassword("");
      setSession({ checking: false, configured: true, authenticated: true });
      setNotice("You are in. Changes publish to the live site.");
    } catch (error) {
      setNotice(error.message || "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      const response = await writerRequest("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Could not sign out. Please try again.");
      setSession({ checking: false, configured: true, authenticated: false });
      startNew();
      setNotice("Signed out.");
    } catch (error) {
      setNotice(error.message || "Could not sign out. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function save(event) {
    event.preventDefault();
    if (!canSave) {
      setNotice("Title, slug, summary, date, and at least one paragraph are required.");
      return;
    }
    const slug = draft.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    if (!slug) {
      setNotice("That slug is not usable. Use letters, numbers, and hyphens.");
      return;
    }
    const body = draft.body
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
    const saved = {
      slug,
      title: draft.title.trim(),
      summary: draft.summary.trim(),
      dateISO: draft.dateISO,
      body,
      media: { images: draft.images },
    };
    setBusy(true);
    setNotice("Publishing…");
    try {
      const response = await writerRequest("/api/admin/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...saved, previousSlug: selectedSlug }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not publish this post.");
      onContentChange(result);
      const published = result.posts.find((post) => post.slug === slug);
      setSelectedSlug(slug);
      setDraft({ ...draft, slug, body: body.join("\n\n") });
      setNotice(`Published live. Your post is now at ${postHref(published || { slug })}.`);
    } catch (error) {
      setNotice(error.message || "Could not publish this post.");
    } finally {
      setBusy(false);
    }
  }

  async function uploadImages(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setBusy(true);
    setNotice(`Uploading ${files.length} image${files.length === 1 ? "" : "s"}…`);
    try {
      const uploaded = [];
      for (const file of files) {
        const form = new FormData();
        form.append("file", file);
        const response = await writerRequest("/api/admin/upload", { method: "POST", body: form }, 60_000);
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "An image could not upload.");
        uploaded.push(result.image);
      }
      setDraft((current) => ({ ...current, images: [...current.images, ...uploaded] }));
      setNotice("Image uploaded. Add useful alt text, then publish when ready.");
    } catch (error) {
      setNotice(error.message || "Upload failed.");
    } finally {
      event.target.value = "";
      setBusy(false);
    }
  }

  function updateImage(index, field, value) {
    setDraft((current) => ({
      ...current,
      images: current.images.map((image, imageIndex) => imageIndex === index ? { ...image, [field]: value } : image),
    }));
  }

  function removeImage(index) {
    setDraft((current) => ({ ...current, images: current.images.filter((_, imageIndex) => imageIndex !== index) }));
  }

  async function removePost() {
    if (!selectedSlug) return;
    setBusy(true);
    setNotice("Removing the post…");
    try {
      const response = await writerRequest("/api/admin/posts", {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          slug: selectedSlug,
          hideStaticPost: posts.some((post) => post.slug === selectedSlug),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not remove this post.");
      onContentChange(result);
      startNew();
      setNotice("Removed from the live site.");
    } catch (error) {
      setNotice(error.message || "Could not remove this post.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="writer-desk">
      <PageHeader title="Writer desk">
        <p>
          A quiet place to edit posts without turning the portfolio into some dumbass dashboard.
        </p>
      </PageHeader>
      <div className="writer-desk-note" role="note">
        <strong>Live publishing desk.</strong> Posts, edits, deletions, and images are shared with the site after you publish.
      </div>
      {session.checking ? (
        <p className="writer-desk-status" aria-live="polite">Checking the writer desk…</p>
      ) : !session.configured ? (
        <section className="writer-desk-gate" aria-labelledby="writer-setup-title">
          <p className="mono">ONE LAST SETUP STEP</p>
          <h2 id="writer-setup-title">Set the admin password once.</h2>
          <p>Add <code>ADMIN_PASSWORD</code> in the Vercel project’s Production environment, then redeploy. The content store is already connected.</p>
        </section>
      ) : !session.authenticated ? (
        <form className="writer-desk-gate writer-desk-login" onSubmit={signIn}>
          <p className="mono">PRIVATE AREA</p>
          <h2>Enter the writer desk.</h2>
          <label>
            Admin password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
          </label>
          <button className="writer-desk-save" type="submit" disabled={busy}>{busy ? "Checking…" : "Unlock editor"}</button>
          <p className="writer-desk-status" aria-live="polite">{notice}</p>
        </form>
      ) : (
      <div className="writer-desk-grid">
        <aside className="writer-desk-list" aria-label="Writing posts">
          <button className="writer-desk-new" type="button" onClick={startNew}>
            + New post
          </button>
          <div>
            {activePosts.map((post) => (
              <button
                type="button"
                key={post.slug}
                className={selectedSlug === post.slug ? "is-selected" : ""}
                onClick={() => pickPost(post)}
                aria-pressed={selectedSlug === post.slug}
              >
                <span>{post.title}</span>
                <small>{post.managed ? "live" : "site post"} · {post.dateLabel}</small>
              </button>
            ))}
          </div>
        </aside>
        <form className="writer-desk-form" onSubmit={save}>
          <div className="writer-desk-toolbar">
            <span className="mono">LIVE EDITOR</span>
            <button type="button" onClick={signOut}>Sign out</button>
          </div>
          <p className="writer-desk-status" aria-live="polite">
            {notice}
          </p>
          <label>
            Title
            <input name="title" value={draft.title} onChange={updateDraft} required />
          </label>
          <label>
            URL slug
            <input
              name="slug"
              value={draft.slug}
              onChange={updateDraft}
              spellCheck="false"
              required
            />
          </label>
          <label>
            Published date
            <input name="dateISO" type="date" value={draft.dateISO} onChange={updateDraft} required />
          </label>
          <label>
            Index summary
            <textarea name="summary" value={draft.summary} onChange={updateDraft} rows="3" required />
          </label>
          <label>
            Body
            <textarea
              name="body"
              value={draft.body}
              onChange={updateDraft}
              rows="14"
              placeholder="Use a blank line between paragraphs."
              required
            />
          </label>
          <fieldset className="writer-desk-images">
            <legend>Images</legend>
            <p>JPG, PNG, WebP, or GIF. Up to 5 MB each. Describe the image for readers who cannot see it.</p>
            <label className="writer-desk-upload">
              <span>Upload images</span>
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple onChange={uploadImages} disabled={busy} />
            </label>
            {draft.images.map((image, index) => (
              <div className="writer-desk-image" key={image.src}>
                <img src={image.src} alt="" />
                <div>
                  <label>Alt text<input value={image.alt} onChange={(event) => updateImage(index, "alt", event.target.value)} placeholder="What is happening in this image?" /></label>
                  <label>Caption <em>(optional)</em><input value={image.caption || ""} onChange={(event) => updateImage(index, "caption", event.target.value)} /></label>
                  <button type="button" onClick={() => removeImage(index)}>Remove image</button>
                </div>
              </div>
            ))}
          </fieldset>
          <div className="writer-desk-actions">
            <button className="writer-desk-save" type="submit" disabled={!canSave || busy}>
              {busy ? "Working…" : "Publish changes"}
            </button>
            {selectedSlug && <a href={postHref({ slug: selectedSlug })} target="_blank" rel="noreferrer">View post <Arrow external /></a>}
          </div>
          {selectedSlug && (
            <div className="writer-desk-danger">
              {removing ? <><p>Remove <strong>{draft.title || selectedSlug}</strong> from the live site? This hides it immediately.</p><button type="button" onClick={removePost} disabled={busy}>Yes, remove post</button><button type="button" onClick={() => setRemoving(false)} disabled={busy}>Keep it</button></> : <button type="button" onClick={() => setRemoving(true)}>Remove this post</button>}
            </div>
          )}
        </form>
      </div>
      )}
    </div>
  );
}

function Post({ post }) {
  return (
    <>
      <PageHeader
        back="/writing"
        backLabel="Writing"
        title={post.title}
        meta={post.dateLabel}
      />
      <article className="article-body post-body">
        {post.body.map((paragraph, i) => (
          <p key={i}>
            <CompanyText>{paragraph}</CompanyText>
          </p>
        ))}
        {post.media?.images && (
          <div className="project-gallery">
            {post.media.images.map((item) => (
              <figure key={item.src}>
                <img
                  src={item.src}
                  alt={item.alt}
                  width="720"
                  height="540"
                  loading="lazy"
                />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
        <div className="article-end">
          <a href="/writing">← All writing</a>
        </div>
      </article>
    </>
  );
}

export default function PortfolioApp({
  path = typeof window === "undefined"
    ? "/"
    : window.location.pathname.replace(/\/$/, "") || "/",
}) {
  const [writerContent, setWriterContent] = useState(emptyWriterContent);
  const [writingStatus, setWritingStatus] = useState("loading");
  const activePosts = combinePosts(posts, writerContent);
  useEffect(() => {
    let current = true;
    writerRequest("/api/posts", {}, 12_000)
      .then(async (response) => ({ ok: response.ok, body: await response.json() }))
      .then(({ ok, body }) => {
        if (!ok || !Array.isArray(body.posts)) throw new Error("Writing unavailable");
        if (current) {
          setWriterContent(body);
          setWritingStatus("ready");
        }
      })
      .catch(() => { if (current) setWritingStatus("error"); });
    return () => { current = false; };
  }, []);
  const isLivePostPath = path.startsWith("/writing/live/");
  const liveSlug = isLivePostPath ? path.split("/").pop() : null;
  const livePost = liveSlug ? activePosts.find((p) => p.slug === liveSlug) : null;
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  const post = activePosts.find((p) => path === `/writing/${p.slug}`) || livePost;
  const pages = {
    "/": <Home />,
    "/vivacity": <Vivacity />,
    "/projects": <ProjectIndex />,
    "/research": <Research />,
    "/work": <Work />,
    "/writing": <Writing activePosts={activePosts} />,
    "/admin": (
      <WriterDesk
        activePosts={activePosts}
        onContentChange={setWriterContent}
      />
    ),
  };
  const page = project ? (
    <ProjectPage project={project} />
  ) : post ? (
    <Post post={post} />
  ) : isLivePostPath && writingStatus !== "ready" ? (
    <>
      <PageHeader title={writingStatus === "loading" ? "Loading post…" : "Could not load this post"}>
        <p role="status">{writingStatus === "loading" ? "Fetching the latest published writing." : "Writing is temporarily unavailable. Please try again."}</p>
      </PageHeader>
      {writingStatus === "error" && <button type="button" onClick={() => window.location.reload()}>Try again</button>}
    </>
  ) : (
    pages[path] || (
      <>
        <PageHeader title="Page not found">
          <p>
            <CompanyText>This address has moved or doesn’t exist.</CompanyText>
          </p>
        </PageHeader>
        <a className="text-link" href="/">
          Return home <Arrow />
        </a>
      </>
    )
  );
  return (
    <>
      {isLivePostPath ? (
        <>
          <title>{`${livePost?.title || (writingStatus === "ready" ? "Post not found" : "Writing")} | ${site.name}`}</title>
          <meta name="description" content={livePost?.summary || "Writing by Tanish Anand."} />
          <link rel="canonical" href={`${site.url}${livePost ? postHref(livePost) : path}`} />
          {livePost ? (
            <>
              <meta property="og:title" content={livePost.title} />
              <meta property="og:description" content={livePost.summary} />
              <meta property="og:type" content="article" />
              <meta property="og:url" content={`${site.url}${postHref(livePost)}`} />
            </>
          ) : <meta name="robots" content="noindex, follow" />}
        </>
      ) : null}
      <Shell path={path} activePosts={activePosts}>{page}</Shell>
    </>
  );
}
