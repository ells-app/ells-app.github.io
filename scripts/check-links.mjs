// Every local link, image and anchor in the built pages must exist. External addresses are only listed.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "..", "dist");
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const fileFor = (pathname) => {
  const file = path.join(dist, decodeURIComponent(pathname));
  return existsSync(file) && statSync(file).isDirectory() ? path.join(file, "index.html") : file;
};
const broken = [];
const external = new Set();
const pages = walk(dist).filter((f) => f.endsWith(".html"));
for (const page of pages) {
  const here = "/" + path.relative(dist, page).replaceAll("\\", "/").replace(/index\.html$/, "");
  const html = readFileSync(page, "utf8");
  for (const [, link] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    if (/^https?:/.test(link) && !link.startsWith("https://ells-app.github.io")) { external.add(link); continue; }
    const url = new URL(link, new URL(here, "https://ells-app.github.io"));
    const file = fileFor(url.pathname);
    if (!existsSync(file)) broken.push(`${here}: ${link}`);
    else if (url.hash && !readFileSync(file, "utf8").includes(`id="${url.hash.slice(1)}"`)) broken.push(`${here}: ${link} (anchor)`);
  }
  // The one small script is written into the page; no script file, ours or anyone else's, is loaded.
  if (/<script[^>]*\ssrc=/.test(html)) broken.push(`${here}: loads a script file`);
}
for (const css of walk(dist).filter((f) => f.endsWith(".css"))) {
  for (const [, link] of readFileSync(css, "utf8").matchAll(/url\(([^)]+)\)/g)) {
    const target = link.replace(/["']/g, "");
    if (/^https?:/.test(target)) broken.push(`${path.basename(css)}: external resource ${target}`);
    else if (!target.startsWith("data:") && !existsSync(fileFor(new URL(target, "https://x/_astro/").pathname))) broken.push(`${path.basename(css)}: ${target}`);
  }
}
const app = path.resolve(import.meta.dirname, "..", "..", "agentloom-public");
const slug = (heading) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
let documents = 0;
for (const link of existsSync(app) ? external : []) {
  const match = link.match(/^https:\/\/github\.com\/ells-app\/ells(?:\/blob\/main\/([^#]+))?(?:#(.+))?$/);
  if (!match || (!match[1] && !match[2])) continue;
  const [, name = "README.md", hash] = match;
  const file = path.join(app, name);
  documents++;
  if (!existsSync(file)) { broken.push(`document missing: ${link}`); continue; }
  if (!hash || hash === "readme") continue;
  const source = readFileSync(file, "utf8");
  const anchors = [...source.matchAll(/^#{1,6} (.+?)\r?$/gm)].map((m) => slug(m[1])).concat([...source.matchAll(/<a id="([^"]+)"/g)].map((m) => m[1]));
  if (!anchors.includes(decodeURIComponent(hash))) broken.push(`heading missing: ${link}`);
}
console.log(`${documents} links into the app repository checked`);
console.log(`${pages.length} pages, ${broken.length} broken`);
for (const line of broken) console.log("  " + line);
console.log("external:", [...external].sort().join("\n  "));
process.exit(broken.length ? 1 : 0);