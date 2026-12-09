import { useEffect, useState } from "react";
import OrbitSimulation from "./OrbitSimulation.jsx";
import { site, projects, posts, experiences, homepageExperience, recognition, programs, researchLinks, routeMeta, vivacityLead } from "./content.js";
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
  return `/writing/${post.slug}`;
}

async function writerRequest(url, options = {}, timeoutMs = 30_000) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error("This is taking too long. Refresh the writer desk before trying again.");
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
    ["/work", "Experiences"],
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
          <a href={site.emailUrl}>
            Email <Arrow external />
          </a>
          <External href={site.booking}><Brand name="cal">Book a call</Brand></External>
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
  if (path.startsWith("/work/")) {
    crumbs.push({ "@type": "ListItem", position: 2, name: "Experiences", item: `${site.url}/work` });
  }
  if (path !== "/") crumbs.push({ "@type": "ListItem", position: crumbs.length + 1, name: meta.title.split(" | ")[0], item: `${site.url}${path}` });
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
    (item) => path === `/writing/${item.slug}`,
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
        <h1>Tanish Anand<span className="name-period">.</span></h1>
        <p className="intro-signature">Against the whole world.</p>
        <p className="intro-lead">I’m 16, based in Bengaluru, and co-founder and CTO of <a href="/vivacity"><Brand name="vivacity">Vivacity</Brand></a>.</p>
        <p className="intro-secondary">{vivacityLead}</p>
      </section>
      <section id="background" className="highlights" aria-labelledby="background-title">
        <div className="section-title">
          <h2 id="background-title">Experiences</h2>
          <a className="quiet-link" href="/work">All experiences <Arrow /></a>
        </div>
        <ExperienceList featured />
      </section>
      <section className="home-vivacity" aria-labelledby="home-vivacity-title">
        <div className="section-title">
          <h2 id="home-vivacity-title"><Brand name="vivacity">Vivacity</Brand></h2>
          <a className="quiet-link" href="/vivacity">Read about Vivacity <Arrow /></a>
        </div>
        <p className="section-description">Vivacity is a virtual lab for AI agents. We’re starting with robotics teams that need to test why a robot behaves a certain way. An agent can change a condition, run the test again, and compare the results from the same starting point.</p>
      </section>
      <section className="home-projects" aria-labelledby="selected-project-title">
        <div className="section-title">
          <h2 id="selected-project-title">Projects</h2>
          <a className="quiet-link" href="/projects">All projects <Arrow /></a>
        </div>
        <figure className="home-robot">
          <a href="/projects/robowars">
            <img src="/story/prixx-rudra.webp" alt="Rudra, a black combat robot with yellow wheels and Prixx Robotics lettering" width="1080" height="1080" loading="lazy" />
          </a>
          <figcaption>Rudra, a 1.5 kg combat robot from Prixx Robotics.</figcaption>
        </figure>
      </section>
      <section className="home-writing">
        <div className="section-title">
          <h2>Writing</h2>
          <a className="quiet-link" href="/writing">All notes <Arrow /></a>
        </div>
        {posts.slice(0, 2).map((post) => (
          <a className="note-row" href={postHref(post)} key={post.slug}>
            <span>{post.title}</span><span className="mono">{post.year}<Arrow /></span>
          </a>
        ))}
      </section>
      <p className="portfolio-fun">For fun <a href="/orbit">Orbital sandbox <Arrow /></a></p>
      <section id="contact" className="article-body portfolio-contact">
        <h2>Contact</h2>
        <p>If your robotics team has hardware and wants to test before deployment, or you’re an angel interested in our small round, email me.</p>
        <div className="contact-links">
          <a href={site.emailUrl}>{site.email}</a>
          <External href={site.booking}><Brand name="cal">Book a call</Brand></External>
        </div>
      </section>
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
      <PageHeader title={<Brand name="vivacity">Vivacity</Brand>} meta="Co-founder & CTO">
        <p>{vivacityLead}</p>
      </PageHeader>
      <div className="page-links">
        <External href={site.vivacity}>Visit tryvivacity.com</External>
      </div>
      <article className="article-body">
        <section>
          <h2>Why we’re building it</h2>
          <p>When a robot fails a task, the team has to decide what to test first. At IIT Kanpur, we saw how much work went into turning an idea from a paper into an experiment a team could run and change. We started with an internal tool for that workflow. We’re building Vivacity to give agents a place to do that work with robotics teams.</p>
        </section>
        <section>
          <h2>How it works</h2>
          <ol className="vivacity-steps">
            <li><strong>Set up the world.</strong> Register the robot, define the task, and save the starting state.</li>
            <li><strong>Commit a prediction.</strong> Choose a variable to change and record what you expect to observe.</li>
            <li><strong>Run competing tests.</strong> Start each version from the same saved state, change the chosen condition, and run it in simulation.</li>
            <li><strong>Check the trace.</strong> Compare what happened with the prediction. Keep the settings and observations so someone else can inspect the result and decide what to test next.</li>
          </ol>
        </section>
        <section>
          <h2>What gets recorded</h2>
          <p>Each run leaves a record of the starting state, the change the agent made, and what the simulator observed. If a team measures the same behavior on hardware, those measurements can be evaluated separately and compared with the simulation.</p>
        </section>
        <section>
          <h2>My role</h2>
          <p>I co-founded Vivacity and work on the research and engineering behind the experiment loop. I’m interested in what an agent has to observe, predict, and record so its conclusion can be checked.</p>
        </section>
        <section>
          <h2>What comes next</h2>
          <p>We’re working toward agents that can investigate failures on their own, choose the next test, and leave a trace of how they reached a conclusion. In the long run, we want that same loop to support scientific discovery.</p>
        </section>
        <section>
          <h2>Research artefacts</h2>
          <p>See the code and data on <a href={researchLinks.github}>GitHub</a> or open <a href={researchLinks.doi}>DOI 10.5281/zenodo.24635552</a>.</p>
        </section>
      </article>
    </>
  );
}

function Orbit() {
  return (
    <>
      <PageHeader title="Orbital sandbox">
        <p>Change the velocity of an orbit and compare trajectories in the browser.</p>
      </PageHeader>
      <OrbitSimulation />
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
            Work in robotics, agents, and student engineering.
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
            <span className="index-year mono">{p.category}</span>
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
        <h2>More work</h2>
        <p>D2AR and LumenSeed.</p>
        <External href={site.github}>More on GitHub</External>
      </aside>
    </>
  );
}

function ProjectPage({ project }) {
  return (
    <>
      <PageHeader back="/projects" backLabel="Projects" title={project.title} meta={project.role}>
        <p>{project.subtitle}</p>
      </PageHeader>
      <article className="article-body">
        <p>{project.summary}</p>
        {project.sections?.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.body.map((line) => <p key={line}><CompanyText>{line}</CompanyText></p>)}
          </section>
        ))}
        {project.gallery && (
          <div className="project-gallery">
            {project.gallery.map(({ src, alt, caption, width, height }) => (
              <figure key={src}>
                <img src={src} alt={alt} width={width} height={height} loading="lazy" />
                {caption && <figcaption>{caption}</figcaption>}
              </figure>
            ))}
          </div>
        )}
        {project.relatedPost && (
          <a className="text-link" href={`/writing/${project.relatedPost}`}>Read the essay <Arrow /></a>
        )}
        {project.link && <p><External href={project.link}>Visit {project.title}</External></p>}
        <div className="article-end"><a href="/projects">← All projects</a></div>
      </article>
    </>
  );
}

function ExperienceList({ featured = false }) {
  const rows = featured
    ? homepageExperience.map((id) => experiences.find((item) => item.id === id))
    : experiences;
  return (
    <ul className="experience-list">
      {rows.map((item) => (
        <li key={item.id} id={item.id}>
          <a className="experience-row" href={`/work/${item.id}`}>
            <span className="experience-identity">
              {item.logo ? <Brand name={item.logo}>{item.organization}</Brand> : <strong>{item.organization}</strong>}
              {!featured && <span className="experience-role">{item.role}</span>}
            </span>
            <span className="experience-description">{item.description}</span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Work() {
  return (
    <>
      <PageHeader title="Experiences">
        <p>Work in robotics, engineering, and research.</p>
      </PageHeader>
      <ExperienceList />
      <article className="article-body work-body">
        <p id="research-artefacts" className="research-artefacts">Research artefacts are public.{" "}
          <External href={researchLinks.github}>GitHub</External>{" · "}
          <External href={researchLinks.doi}>DOI 10.5281/zenodo.24635552</External>
        </p>
        <section className="experience-recognition" id="recognition">
          <h2>Recognition</h2>
          {recognition.map((item) => <p key={item.title}>
            {item.href ? <External href={item.href}>{item.title}</External> : item.title} · {item.detail}
          </p>)}
        </section>
        <section id="programs">
          <h2>Programs & selections</h2>
          {programs.map((item) => <p key={item.title}>{item.title} · {item.detail}</p>)}
        </section>
      </article>
    </>
  );
}

function ExperiencePage({ experience }) {
  const { organization, logo, role, work, links } = experience;
  return (
    <>
      <PageHeader back="/work" backLabel="Experiences" title={logo ? <Brand name={logo}>{organization}</Brand> : organization} meta={role} />
      <article className="article-body experience-detail">
        <section>
          <h2>What I worked on</h2>
          {work.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        {links && (
          <div className="page-links">
            {links.map(([label, href]) => href.startsWith("/")
              ? <a key={href} href={href}>{label} <Arrow /></a>
              : <External key={href} href={href}>{label}</External>)}
          </div>
        )}
      </article>
    </>
  );
}

function Writing({ activePosts }) {
  const orderedPosts = [...activePosts].sort(
    (a, b) => new Date(b.dateISO) - new Date(a.dateISO),
  );

  return (
    <>
      <PageHeader title="Writing">
        <p>
          <CompanyText>
            Notes on Vivacity, research, side projects, and building in Bangalore.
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
    setNotice(post.managed ? "Editing a saved draft." : "Editing a draft of a site post.");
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

  useEffect(() => {
    if (!session.authenticated) return;
    let current = true;
    writerRequest("/api/admin/posts")
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load saved drafts.");
        const content = await response.json();
        if (current) onContentChange(content);
      })
      .catch((error) => { if (current) setNotice(error.message); });
    return () => { current = false; };
  }, [onContentChange, session.authenticated]);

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
      setNotice("You are in. Drafts are ready to edit.");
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
      onContentChange(emptyWriterContent);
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
    setNotice("Saving…");
    try {
      const response = await writerRequest("/api/admin/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...saved, previousSlug: selectedSlug }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save this draft.");
      onContentChange(result);
      setSelectedSlug(slug);
      setDraft({ ...draft, slug, body: body.join("\n\n") });
      setNotice("Draft saved.");
    } catch (error) {
      setNotice(error.message || "Could not save this draft.");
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
      setNotice("Image uploaded. Add alt text, then save the draft.");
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
      setNotice("Removed from the writer desk.");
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
        <strong>Writer desk.</strong> Changes here are saved as drafts. Published writing is updated with the site release.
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
                <small>{post.managed ? "draft" : "site post"} · {post.dateLabel}</small>
              </button>
            ))}
          </div>
        </aside>
        <form className="writer-desk-form" onSubmit={save}>
          <div className="writer-desk-toolbar">
            <span className="mono">DRAFT EDITOR</span>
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
              {busy ? "Working…" : "Save draft"}
            </button>
            {posts.some((post) => post.slug === selectedSlug) && <a href={postHref({ slug: selectedSlug })} target="_blank" rel="noreferrer">View public version <Arrow external /></a>}
          </div>
          {selectedSlug && (
            <div className="writer-desk-danger">
              {removing ? <><p>Remove <strong>{draft.title || selectedSlug}</strong> from the writer desk?</p><button type="button" onClick={removePost} disabled={busy}>Yes, remove post</button><button type="button" onClick={() => setRemoving(false)} disabled={busy}>Keep it</button></> : <button type="button" onClick={() => setRemoving(true)}>Remove from writer desk</button>}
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
            <CompanyText>
              {paragraph.split(/\*([^*\n]+)\*/).map((part, index) => (
                index % 2 === 1 ? <em key={index}>{part}</em> : part
              ))}
            </CompanyText>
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
  const archive = path === "/admin" ? combinePosts(posts, writerContent) : posts;
  const project = projects.find((item) => path === `/projects/${item.slug}`);
  const post = posts.find((item) => path === postHref(item));
  const experience = experiences.find((item) => path === `/work/${item.id}`);
  const pages = {
    "/": <Home />,
    "/vivacity": <Vivacity />,
    "/projects": <ProjectIndex />,
    "/work": <Work />,
    "/writing": <Writing activePosts={posts} />,
    "/orbit": <Orbit />,
    "/admin": <WriterDesk activePosts={archive} onContentChange={setWriterContent} />,
  };
  const page = project ? <ProjectPage project={project} />
    : post ? <Post post={post} />
    : experience ? <ExperiencePage experience={experience} />
    : pages[path] || (
    <>
      <PageHeader title="Page not found"><p>This address has moved or doesn’t exist.</p></PageHeader>
      <a className="text-link" href="/">Return home <Arrow /></a>
    </>
  );
  return <Shell path={path}>{page}</Shell>;
}
