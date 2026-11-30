import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { routeList, routeMeta, site } from "../src/portfolio/content.js";

const base = (process.argv[2] || "http://127.0.0.1:4280").replace(/\/$/, "");
const retired = JSON.parse(await readFile("vercel.json", "utf8")).redirects
  .filter((rule) => !rule.has)
  .map(({ source, destination }) => [source.replace(":slug", "bangalore-day-5"), destination]);
const heldCopy = /Against the whole world|\b(?:MRR|design partners?|paying (?:customer |subscribing )?teams?|Anduril)\b|11\.7x|\$1\.5K|\$15K|Battle of Robo|(?:1\.5|8) kg.{0,24}winner|youngest in category|atanish920@gmail\.com|tanishanand@paxus\.in|tanish\.gg/i;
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
  assert.doesNotMatch(html, heldCopy, route);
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
for (const item of ["Aditya Bhatia (CEO)", "Pavitra Kushwaha (CPO)", "Tanish Anand (CTO)", "Over 500", "More than 52,000", "Roughly 300,000", "78%", "$6.5K", "$10K", "60 g payload", "150 g payload", "Lock predictions and run"]) {
  assert.ok(home.includes(item), `Homepage is missing ${item}`);
}
assert.ok(home.indexOf('id="payload-title"') < home.indexOf('id="background-title"'), "Demo must precede background");
assert.equal(home.split('class="research-artefacts"').length, 2, "Research line appears once");
assert.ok(home.includes('href="https://doi.org/10.5281/zenodo.24635552"'), "Research DOI link");
assert.ok(home.includes('href="/orbit"') && !home.includes("Orbital trajectory simulation"), "Orbit is a secondary link");
assert.match(pages.get("/orbit"), /Orbital trajectory simulation/);
assert.match(pages.get("/projects/robowars"), /Rudra, a 1\.5 kg combat robot from Prixx Robotics\./);
assert.equal((pages.get("/writing").match(/class="writing-index"/g) || []).length, 1);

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
  assert.deepEqual(JSON.parse(content).posts.map((post) => post.slug), ["building-vivacity", "orca-agents-that-act"]);
}
console.log(`PASS: ${routeList.length} public routes, ${assets.size} local assets, ${retired.length} retired routes, metadata and privacy checks at ${base}.`);
