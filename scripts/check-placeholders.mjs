// Fails the build when a grey "picture coming soon" box is left on any built page.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const dist = path.resolve(import.meta.dirname, "..", "dist");
const LEFT = [/class="[^"]*\bplaceholder\b/, /data-shot=/, /캡처 준비/, /화면 캡처 자리/, /앱 화면 잘라 넣기/, /[Ss]creenshot coming/];
const pages = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith(".html"));
const found = pages.flatMap((page) => LEFT.filter((mark) => mark.test(readFileSync(path.join(dist, page), "utf8"))).map((mark) => `${page}: ${mark}`));
if (found.length) {
  console.error("Placeholder boxes are left:\n" + found.join("\n"));
  process.exit(1);
}
console.log(`${pages.length} pages, no placeholder boxes`);
