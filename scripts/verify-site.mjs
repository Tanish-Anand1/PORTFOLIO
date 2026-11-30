import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { routeList, routeMeta, site, posts, projects, experiences, researchLinks, vivacityLead } from "../src/portfolio/content.js";

const base = (process.argv[2] || "http://127.0.0.1:4280").replace(/\/$/, "");
const retired = JSON.parse(await readFile("vercel.json", "utf8")).redirects
  .filter((rule) => !rule.has)
  .map(({ source, destination }) => [source.replace(":slug", "bangalore-day-5"), destination.replace(":slug", "bangalore-day-5")]);
const heldCopy = /\$\s?6(?:\.5K|,500)|Aditya Bhatia \(CEO\)|Entrepreneurs First|Run a payload experiment|api\/payload-experiment|\b(?:MRR|design partners?|paying (?:customer |subscribing )?teams?)\b|11\.7x|\$1\.5K|\$15K|atanish920@gmail\.com|tanishanand@paxus\.in|tanish\.gg/i;
const pages = new Map();
const assets = new Set();
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

for (const route of routeList) {
  const response = await fetch(base + route);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  const meta = routeMeta(route);
  assert.ok(html.includes(`<title>${escape(meta.title)}</title>`), route);
  assert.ok(html.includes(`name="description" content="${escape(meta.description)}"`), route);
  assert.ok(html.includes(`rel="canonical" href="${site.url}${route}"`), route);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route);
  assert.ok(html.includes(site.emailUrl), route);
  assert.ok(html.includes(`href="${site.booking}"`), `${route}: booking link`);
  const stale = html.match(heldCopy);
  assert.ok(!stale, `${route}: found removed copy "${stale?.[0]}"`);
  for (const [, schema] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    assert.doesNotThrow(() => JSON.parse(schema), route);
  }
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) assert.match(image, /\balt="[^"]*"/, route);
  for (const [, src] of html.matchAll(/(?:src|href)="(\/[^"#?]*)[^"]*"/g)) {
    if (!routeList.includes(src)) assets.add(src);
  }
  pages.set(route, html);
}
for (const src of assets) assert.equal((await fetch(base + src, { method: "HEAD" })).status, 200, src);

const home = pages.get("/").replaceAll("<!-- -->", "");
for (const item of ["Experiences", "Anduril", "Prixx Robotics", "/brands/prixx.png", "/story/prixx-rudra.webp", "$11K", "Why we started Vivacity", "What ORCA taught me about agents that act"]) {
  assert.ok(home.includes(item), `Homepage is missing ${item}`);
}
assert.doesNotMatch(home, /ProLearn|ByteForge|Orbital trajectory simulation/);
assert.match(home, /<\/h1><p class="intro-signature">Against the whole world\.<\/p><p class="intro-lead">I’m 16,/);
const vivacity = pages.get("/vivacity");
assert.ok(vivacity.includes(vivacityLead) && vivacity.includes(`href="${researchLinks.doi}"`));
assert.doesNotMatch(vivacity, /payload|pay-as-you-go/i);
const vivacityPreview = home.indexOf('aria-labelledby="home-vivacity-title"');
assert.ok(vivacityPreview >= 0 && vivacityPreview < home.indexOf('aria-labelledby="selected-project-title"'));
assert.match(home.slice(vivacityPreview, home.indexOf('aria-labelledby="selected-project-title"')), /href="\/vivacity">Read about Vivacity/);
const work = pages.get("/work");
for (const item of ["ProLearn", "ByteForge", "Anduril", "ORCA", "Prixx Robotics", "Recognition", "Programs &amp; selections", "10.5281/zenodo.24635552"]) {
  assert.ok(work.includes(item), `Experiences is missing ${item}`);
}
assert.equal(experiences.length, 8);
assert.doesNotMatch(work, /work-role|\/work\/vivacity|2026 - present/);
for (const entry of experiences) {
  const path = `/work/${entry.id}`;
  assert.ok(work.includes(`href="${path}"`), `${path}: missing Experiences link`);
  const detail = pages.get(path);
  assert.ok(detail.includes("What I worked on") && detail.includes(entry.work[0]), `${path}: missing work detail`);
}
assert.ok(home.includes('href="/orbit"'));
assert.match(pages.get("/orbit"), /Orbital trajectory simulation/);
assert.match(pages.get("/projects/robowars"), /Rudra, a 1\.5 kg combat robot from Prixx Robotics\./);
const robowarsText = pages.get("/projects/robowars").replace(/<[^>]+>/g, "");
assert.match(robowarsText, /8 kg class at IIT Bombay, the 30 kg class at IIT Kanpur, and the 1\.5 kg class in Russia/);
assert.match(robowarsText, /youngest winner[\s\S]*Exuberance[\s\S]*8 kg robot beat a 20 kg robot/);
assert.ok(projects.length >= 14);
assert.ok(posts.length >= 18);
for (const post of posts) assert.ok(pages.get("/writing").includes(`href="/writing/${post.slug}"`), post.slug);

for (const [source, destination] of retired) {
  const response = await fetch(base + source, { redirect: "manual" });
  if (response.status >= 300 && response.status < 400) {
    assert.equal(new URL(response.headers.get("location"), base).href, new URL(destination, base).href, source);
  } else if (source.startsWith("/writing/live/") && base.includes("127.0.0.1")) {
    // Vite preview does not apply Vercel's parameterized redirects.
    assert.ok(!(await response.text()).includes("earn enough to go back"), source);
  } else {
    assert.ok((await response.text()).includes(`url=${destination}`), source);
  }
}
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url), routeList.map((route) => site.url + route));
for (const path of ["/llms.txt", "/.well-known/llms.txt", "/.well-known/security.txt", "/humans.txt", "/Tanish_Anand_Resume.txt"]) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  const copy = await response.text();
  assert.match(copy, /tanish@tryvivacity\.com/, path);
  assert.doesNotMatch(copy, heldCopy, path);
}
if (!base.includes("127.0.0.1") && !base.includes("localhost")) {
  const response = await fetch(base + "/api/posts");
  assert.equal(response.status, 200);
  const content = await response.text();
  assert.doesNotMatch(content, heldCopy);
  assert.deepEqual(JSON.parse(content).posts.map((post) => post.slug), posts.map((post) => post.slug));
  const retiredEndpoint = await fetch(base + "/api/payload-experiment", { redirect: "manual" });
  assert.equal(retiredEndpoint.status, 404);
}
console.log(`PASS: ${routeList.length} public routes, ${assets.size} local assets, ${retired.length} retired routes, metadata and privacy checks at ${base}.`);
