import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { projects, routeList, routeMeta, site } from "../src/portfolio/content.js";

const base = (process.argv[2] || process.env.PORTFOLIO_PREVIEW_URL || "http://127.0.0.1:4280").replace(/\/$/, "");
console.log(`Verifying ${base}`);
const titles = new Set();
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
for (const route of routeList) {
  const response = await fetch(`${base}${route}`);
  assert.equal(response.status, 200, `${route}: HTTP status`);
  const html = await response.text();
  const meta = routeMeta(route);
  assert.ok(
    html.includes(`<title>${escape(meta.title)}</title>`),
    `${route}: wrong title or wrong HTML fallback`,
  );
  assert.ok(
    html.includes(`name="description" content="${escape(meta.description)}"`),
    `${route}: wrong description`,
  );
  assert.ok(
    html.includes(`rel="canonical" href="${site.url}${route}"`),
    `${route}: wrong canonical`,
  );
  assert.equal(
    (html.match(/<h1[ >]/g) || []).length,
    1,
    `${route}: expected one h1`,
  );
  assert.ok(!titles.has(meta.title), `${route}: duplicate title`);
  titles.add(meta.title);
  const content = html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]+>/g, "");
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image, /\bsrc="[^"]+"/, `${route}: image has no source`);
    assert.match(image, /\balt="[^"]*"/, `${route}: image has no alternative text`);
  }
  assert.ok(!/\brudra\b/i.test(content), `${route}: obsolete project name`);
  for (const href of [
    site.emailUrl,
    site.booking,
    site.github,
    site.twitter,
    site.linkedin,
  ]) {
    assert.ok(
      html.includes(`href="${href}"`),
      `${route}: missing contact link ${href}`,
    );
  }
  for (const href of site.metadataLinks) {
    assert.ok(
      html.includes(href),
      `${route}: missing official link from metadata ${href}`,
    );
  }
  const staticSchemaMatch = html.match(
    /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/,
  );
  assert.ok(staticSchemaMatch, `${route}: missing static JSON-LD metadata`);
  const staticSchema = JSON.parse(staticSchemaMatch[1]);
  const profilePage = staticSchema["@graph"].find(
    (item) => item["@type"] === "ProfilePage",
  );
  assert.deepEqual(
    profilePage?.relatedLink,
    site.metadataLinks,
    `${route}: incomplete official-link metadata`,
  );
  const removedCompanyTerms = [
    String.fromCharCode(120, 65, 73),
    String.fromCharCode(71, 114, 111, 107),
  ];
  assert.ok(
    removedCompanyTerms.every(
      (term) => !html.toLowerCase().includes(term.toLowerCase()),
    ),
    `${route}: removed company content remains in rendered HTML`,
  );
  assert.ok(
    !/[\u2014\u2013]/.test(content),
    `${route}: banned dash in content`,
  );
  for (const [, src] of html.matchAll(/(?:src|href)="(\/[^"#?]*)[^"]*"/g)) {
    if (routeList.includes(src) || src === "/") continue;
    await access(resolve("dist", `.${src}`)).catch(() =>
      assert.fail(`${route}: missing local asset or route ${src}`),
    );
  }
}
const missing = await readFile("dist/404.html", "utf8");
const vivacity = await readFile("dist/vivacity.html", "utf8");
const homepage = await readFile("dist/index.html", "utf8");
const homepageBody = homepage.split("<body")[1] || homepage;
assert.ok(homepageBody.includes("Founder, engineer, and robot builder."), "homepage: missing personal introduction");
assert.ok(homepageBody.includes("Emergent Ventures") && homepageBody.includes("CD Projekt RED") && homepageBody.includes("Anduril") && homepageBody.includes("IIT Bombay"), "homepage: missing selected proof points");
assert.ok(homepageBody.includes("Against the whole world.") && homepageBody.includes("I’m 16, building") && homepageBody.includes("virtual labs where AI agents test hypotheses against the physical world."), "homepage: missing signature line or founder one-liner");
assert.ok(homepageBody.indexOf("Emergent Ventures") < homepageBody.indexOf("CD Projekt RED") && homepageBody.indexOf("CD Projekt RED") < homepageBody.indexOf("Anduril"), "homepage: highlight order should lead with the grant, then two roles");
assert.ok(homepageBody.includes('/brands/cdprojektred.png') && homepageBody.includes('/brands/iitb.png'), "homepage: missing CD Projekt RED or robotics logo");
assert.ok(homepageBody.indexOf('class="highlights"') < homepageBody.indexOf('class="home-vivacity"'), "homepage: personal proof should precede the product section");
assert.ok(homepageBody.includes("$10,000 grant to build Vivacity"), "homepage: missing the first grant highlight");
assert.ok(!/investor brief|phone number|birth date|equity split|school plans/i.test(homepageBody), "homepage: removed or private copy remains");
const projectOrder = ["orca", "robowars", "airis", "orbis-2045", "sudo", "whocodedmore", "clusterorch-gym", "educore"];
assert.deepEqual(projects.slice(0, projectOrder.length).map((project) => project.slug), projectOrder, "project index: application priorities are out of order");
for (const slug of projectOrder) {
  assert.ok(routeList.includes(`/projects/${slug}`), `project index: missing ${slug}`);
}
assert.ok(
  vivacity.includes("PRODUCT RUN / BROWSER-SIDE") && vivacity.includes("An action. A bad outcome. A better branch."),
  "/vivacity: missing the inspectable product run",
);
assert.ok(
  !vivacity.includes("vivacity-lab.glb"),
  "/vivacity: obsolete Blender asset reference",
);
assert.ok(vivacity.includes("Early traction, without the theatre"), "/vivacity: missing traction heading");
assert.ok(vivacity.includes("three paying customer teams") && vivacity.includes("pay-as-you-go") && vivacity.includes("signed letter of intent"), "/vivacity: missing company-reported traction summary");
assert.ok(!/two design partners|YC application|id="playground"|Orbital dynamics workbench/i.test(vivacity), "/vivacity: unsupported or removed copy remains");
assert.equal((vivacity.match(/id="agent-run"/g) || []).length, 1, "/vivacity: expected one inspectable product run");
assert.ok(!/\$\s?\d|USD|monthly revenue|per month/i.test(vivacity), "/vivacity: a financial figure is public");
assert.ok(!/Armatrix|investor brief/i.test(vivacity), "/vivacity: private counterparty or removed page copy remains");
const experience = await readFile("dist/work.html", "utf8");
for (const employer of ["Emergent Ventures", "Vivacity", "ProLearn", "IIT Kanpur", "ORCA", "CD Projekt Red", "ByteForge", "Anduril Industries", "Prixx Robotics"]) {
  assert.ok(experience.includes(employer), `/work: missing ${employer} from the timeline`);
}
assert.ok(experience.includes('id="recognition"'), "/work: missing recognition section");
assert.ok(experience.includes('id="programs"'), "/work: missing programs and selections");
for (const proof of ["AIBOOMI", "International Olympiad in Artificial Intelligence", "International Computer Science Olympiad", "Forge Residency", "Invention by NoveltyHQ", "Entrepreneurs First"]) {
  assert.ok(experience.includes(proof), `/work: missing ${proof}`);
}
assert.ok(experience.includes('id="cd-projekt-red"') && experience.includes('id="anduril"'), "/work: missing direct links for the homepage role highlights");
const sitemap = await readFile("dist/sitemap.xml", "utf8");
assert.ok(!sitemap.includes("/vivacity/brief"), "sitemap: removed brief route remains");
assert.ok(!sitemap.includes("/work/emergent-ventures"), "sitemap: removed grant article remains");
assert.ok(!sitemap.includes("/projects/osiris") && !sitemap.includes("/projects/physicsgpt") && !sitemap.includes("/projects/complianceguard") && !sitemap.includes("/projects/anti-sleep"), "sitemap: removed project remains");
assert.ok(!sitemap.includes("/writing/bangalore-day-") && !sitemap.includes("/writing/osiris-camera-ingest"), "sitemap: removed writing remains");
assert.equal((sitemap.match(/<lastmod>2026-11-14<\/lastmod>/g) || []).length, routeList.length, "sitemap: freshness dates are incomplete");
for (const route of routeList) {
  assert.ok(sitemap.includes(`${site.url}${route === "/" ? "/" : route}`), `sitemap: missing ${route}`);
}
for (const [oldPath, target] of [
  ["/vivacity/brief", "/vivacity"],
  ["/work/emergent-ventures", "/work#recognition"],
]) {
  const redirectHtml = await readFile(resolve("dist", `.${oldPath}.html`), "utf8");
  assert.ok(redirectHtml.includes(`url=${target}`), `${oldPath}: missing static redirect to ${target}`);
}
const sourceTexts = await Promise.all([
  readFile("public/Tanish_Anand_Resume.txt", "utf8"),
  readFile("public/llms.txt", "utf8"),
]);
for (const text of sourceTexts) {
  assert.ok(!/phone number|birth date|equity split|school plans|Armatrix/i.test(text), "public text file: private or removed detail remains");
}
const llmsProgress = sourceTexts[1].split("## Vivacity progress")[1]?.split("## Contact")[0] || "";
assert.ok(llmsProgress.includes("three paying customer teams") && llmsProgress.includes("pay-as-you-go"), "llms.txt: missing traction summary");
assert.ok(!llmsProgress.includes("two design partners"), "llms.txt: unsupported design-partner claim remains");
assert.ok(!/YC application|\$\s?\d|USD|monthly revenue|per month/i.test(llmsProgress), "llms.txt: removed naming or financial details are public");
for (const [oldPath, target] of [
  ["/projects/rudra", "/projects"],
  ["/projects/osiris", "/projects"],
  ["/projects/physicsgpt", "/projects"],
  ["/writing/rudra-camera-ingest", "/writing"],
  ["/writing/osiris-camera-ingest", "/writing"],
  ["/writing/bangalore-day-1", "/writing/building-vivacity"],
  ["/writing/byteforge-execron-1", "/writing/byteforge"],
]) {
  const response = await fetch(`${base}${oldPath}`, { redirect: "manual" });
  if ([301, 302, 307, 308].includes(response.status)) {
    assert.equal(new URL(response.headers.get("location"), base).pathname, target, `${oldPath}: wrong redirect`);
  } else {
    assert.equal(response.status, 200, `${oldPath}: redirect page status`);
    assert.ok((await response.text()).includes(`url=${target}`), `${oldPath}: missing legacy redirect`);
  }
}
assert.ok(
  missing.includes("Page not found") && missing.includes("noindex, follow"),
);
console.log(
  `PASS: ${routeList.length} real HTTP routes at ${base}; prerendered content, unique metadata, local assets, links, and copy checks.`,
);
