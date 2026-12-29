// Pictures of the built site: docs/shots/ (1440 and 390, Korean and English, light and dark, and the line map at
// three moments and with reduced motion) and the share pictures public/og-ko.png and og-en.png.
//   npm run build && node scripts/shots.mjs && npm run build   (the second build copies the new share pictures)
import { createServer } from "node:http";
import { mkdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import { openBrowser, sleep } from "./browser.mjs";

const site = path.resolve(import.meta.dirname, "..");
const dist = path.join(site, "dist");
const out = process.env.SHOTS_DIR ?? path.join(site, "docs", "shots");
mkdirSync(out, { recursive: true });

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff" };
const server = createServer((request, response) => {
  let file = path.join(dist, decodeURIComponent(new URL(request.url, "http://x").pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!file.startsWith(dist) || !existsSync(file)) { response.writeHead(404).end(); return; }
  response.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await openBrowser({ width: 1440, height: 900 });
const { run, go, shot, scheme, size } = browser;
try {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    for (const [lang, where] of [["ko", "/"], ["en", "/en/"]]) {
      for (const mode of ["light", "dark"]) {
        await scheme(mode);
        await size(width, height);
        await go(origin + where);
        // Lazy images load before the whole page is pictured.
        await run("Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); })).then(() => true)");
        const overflow = await run("document.documentElement.scrollWidth - document.documentElement.clientWidth");
        const full = await run("document.documentElement.scrollHeight");
        await size(width, full);
        await sleep(400);
        await shot(path.join(out, `${lang}-${width}-${mode}.png`));
        console.log(lang, width, mode, "height", full, "sideways overflow", overflow);
      }
    }
  }

  // Small text and small tap targets at 390.
  await size(390, 844);
  await go(origin + "/");
  console.log("text under 12px:", await run(`JSON.stringify([...document.querySelectorAll('body *')].filter((e) => e.childElementCount === 0 && e.textContent.trim() && e.getClientRects().length && parseFloat(getComputedStyle(e).fontSize) * (e.ownerSVGElement ? e.ownerSVGElement.getBoundingClientRect().width / e.ownerSVGElement.viewBox.baseVal.width : 1) < 12).map((e) => e.textContent.trim()))`));

  // The line map at the start, on its way back and at the end; then as a visitor who asked for less motion sees it.
  const mapShot = async (file) => {
    const clip = await run("(() => { const b = document.querySelector('.routemap').getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, width: b.width, height: b.height }; })()");
    await shot(path.join(out, file), { clip });
  };
  await size(1440, 1200); // the whole map is on screen: pictures from beyond the screen miss the moving parts
  for (const [lang, where] of [["ko", "/"], ["en", "/en/"]]) {
    await scheme("light", "no-preference");
    await go(origin + where);
    console.log(lang, "animations", await run("JSON.stringify((() => { const a = document.querySelector('.routemap').getAnimations({ subtree: true }); return { count: a.length, repeating: a.filter((x) => x.effect.getTiming().iterations !== 1).length }; })())"));
    for (const [name, at] of [["1-start", 400], ["2-back", 3400], ["3-end", 7200]]) {
      await run(`document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ${at}; }); true`);
      await sleep(200);
      await mapShot(`map-${lang}-${name}.png`);
    }
    await run("document.querySelector('.replay').click(); true");
    await sleep(1000);
    console.log(lang, "one second after replay:", await run("JSON.stringify([...new Set(document.querySelector('.routemap').getAnimations({ subtree: true }).map((a) => a.playState + ' ' + Math.round(a.currentTime / 500) * 500))])"));
  }
  await scheme("light");
  await go(origin + "/");
  console.log("reduced motion: animations", await run("document.getAnimations().length"), "replay shown", await run("getComputedStyle(document.querySelector('.replay')).display !== 'none'"));
  await mapShot("map-ko-reduced-motion.png");

  // The share pictures, one per language, made from the page's own logo, title, fonts and line map.
  for (const [lang, where, type] of [["ko", "/", 84], ["en", "/en/", 72]]) {
  await size(1280, 640);
  await go(origin + where);
  await run(`(() => {
    const title = document.querySelector('.hero h1').innerText.replace(/\\s+/g, ' ').trim();
    const mark = document.querySelector('.brand svg').outerHTML, map = document.querySelector('.board-area').outerHTML;
    const states = [...document.querySelectorAll('body style')].map((s) => s.outerHTML).join('');
    document.body.innerHTML = '<div style="width:1280px;height:640px;display:flex;flex-direction:column;justify-content:space-between;padding:56px 64px 40px">'
      + '<div style="display:flex;align-items:center;gap:16px;font-size:44px;font-weight:900;letter-spacing:-0.04em;line-height:1">' + mark.replace('<svg', '<svg style="width:52px;height:52px"') + 'ells</div>'
      + '<div style="font-size:${type}px;font-weight:900;letter-spacing:-0.045em;line-height:1.1">' + title + '</div>'
      + '<div class="routemap" style="margin:0;border-width:1px 0 0;padding-top:20px">' + map + '</div></div>' + states;
    document.body.style.overflow = 'hidden';
    return true;
  })()`);
  await run("document.fonts.ready.then(() => true)");
  await sleep(500);
  await shot(path.join(process.env.SHOTS_DIR ?? path.join(site, "public"), `og-${lang}.png`));
  }
  console.log("problems:", browser.problems.join(" | ") || "none");
} finally {
  await browser.close();
  server.close();
}
