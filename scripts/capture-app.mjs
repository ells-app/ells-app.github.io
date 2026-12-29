// Takes the app screenshots used on the Korean pages, from a throwaway engine with practice-mode (mock) AI only.
// Needs the app repository built next to this one (../agentloom with apps/web/out) and Microsoft Edge.
//   node scripts/capture-app.mjs
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { openBrowser, sleep, until } from "./browser.mjs";

const site = path.resolve(import.meta.dirname, "..");
const app = path.resolve(site, process.env.ELLS_APP_DIR ?? "../agentloom");
const out = path.join(site, "src", "assets", "shots", "ko");
mkdirSync(out, { recursive: true });

// Nothing of the real data folder or keys is read.
const data = mkdtempSync(path.join(tmpdir(), "ells-shots-"));
const PORT = 47911;
const code = [
  "import uvicorn, pathlib",
  "from agentloom.app import create_app",
  "from agentloom.web import serve",
  `uvicorn.run(serve(create_app(), pathlib.Path(r'${path.join(app, "apps", "web", "out")}')), host='127.0.0.1', port=${PORT}, log_level='warning')`,
].join("\n");
const engine = spawn(path.join(app, "apps", "engine", ".venv", "Scripts", "python.exe"), ["-X", "utf8", "-B", "-c", code], {
  cwd: path.join(app, "apps", "engine"),
  stdio: "inherit",
  env: { ...process.env, ELLS_DATA_DIR: data, ELLS_ENV_FILE: path.join(data, ".env") },
});

const origin = `http://127.0.0.1:${PORT}`;
const api = async (where, method = "GET", body) => {
  const r = await fetch(`${origin}/api${where}`, { method, headers: { "content-type": "application/json" }, body: body && JSON.stringify(body) });
  if (!r.ok) throw new Error(`${method} ${where}: ${r.status} ${await r.text()}`);
  return r.json();
};

// The example team with every AI replaced by a written practice reply. It goes back once (72 points, then 88).
// The rewrite station waits, so that a run can be pictured while it is going.
const replies = {
  critic: ["첫 문장이 길어요. 주장 하나만 남기고 나누면 읽기 쉬워져요."],
  rewrite: ["# 고친 글\n\n빛의 색은 식물이 자라는 속도를 바꿔요. 같은 조건에서 세 번 재어 보니 빨간빛에서 가장 빨리 자랐어요."],
  score: ['{"score": 72, "feedback": "근거가 되는 숫자를 넣어 주세요."}', '{"score": 88, "feedback": "좋아요."}'],
};
const team = JSON.parse(readFileSync(path.join(app, "templates", "writing-polish.json"), "utf8"));
// Where the cards sit: one row, so that the lines stay readable.
const spot = { input: 0, critic: 330, rewrite: 660, score: 990, output: 1320 };
for (const node of team.nodes) {
  node.ui = { card_pos: { x: spot[node.id], y: 0 } };
  if (node.type === "session") {
    const params = { mock_responses: replies[node.id], ...(node.id === "rewrite" && { mock_delay_ms: 3000 }) };
    node.config = { ...node.config, runner: "mock", model: "", params };
  }
}

let browser;
try {
  await until(() => fetch(`${origin}/api/graphs`).then((r) => r.ok), 60000);
  const settings = await api("/settings");
  await api("/settings", "PUT", { ...settings, tutorial_seen: true });
  const graph = await api("/graphs", "POST", { name: "글 다듬기 팀", nodes: team.nodes, edges: team.edges });

  // Every picture is a part of the window at its own size (the site shows it at that many CSS pixels, taken at 2x for
  // sharp screens). "-narrow" is a smaller part for phones.
  browser = await openBrowser({ width: 1280, height: 900, scale: 2 });
  const { run, go, shot, scheme, send, size } = browser;
  const box = (selector) => run(`(() => { const b = document.querySelector(${JSON.stringify(selector)})?.getBoundingClientRect(); return b && { x: b.x, y: b.y, width: b.width, height: b.height }; })()`);
  const mouse = (type, x, y) => send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
  const editor = async () => {
    await size(1280, 900);
    await go(`${origin}/`);
    await run(`localStorage.setItem('agentloom.graphId', ${JSON.stringify(graph.id)})`);
    await go(`${origin}/editor`);
    await until(() => run(`document.querySelectorAll('.react-flow__node').length > 0`));
    await sleep(1500);
  };
  const zoom = () => run(`new DOMMatrix(getComputedStyle(document.querySelector('.react-flow__viewport')).transform).a`);
  const zoomTo = async (target) => {
    const flow = await box(".react-flow");
    for (let i = 0; i < 12 && Math.abs((await zoom()) - target) > 0.002; i++) {
      await send("Input.dispatchMouseEvent", { type: "mouseWheel", x: flow.x + flow.width / 2, y: flow.y + flow.height / 2, deltaX: 0, deltaY: -Math.log2(target / (await zoom())) / 0.002 });
      await sleep(400);
    }
    if (Math.abs((await zoom()) - target) > 0.01) throw new Error(`the canvas stayed at ${await zoom()}`);
  };
  // Drags the empty canvas, so that what is at (from) ends up at (to).
  const pan = async (from, to) => {
    const start = { x: 40, y: 820 };
    await mouse("mousePressed", start.x, start.y);
    for (let i = 1; i <= 8; i++) await mouse("mouseMoved", start.x + ((to.x - from.x) * i) / 8, start.y + ((to.y - from.y) * i) / 8);
    await mouse("mouseReleased", start.x + to.x - from.x, start.y + to.y - from.y);
    await sleep(600);
  };
  const center = (b) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
  // Everything that is drawn of the line map: lines, station marks and the words themselves (their boxes are wider).
  const drawing = () => run(`(() => {
    const boxes = [...document.querySelectorAll('.react-flow__edge-path, .react-flow__node span, .react-flow__handle')].map((e) => e.getBoundingClientRect());
    for (const root of document.querySelectorAll('.react-flow__node, .react-flow__edgelabel-renderer')) {
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) { const range = document.createRange(); range.selectNodeContents(walk.currentNode); boxes.push(...range.getClientRects()); }
    }
    const b = boxes.filter((r) => r.width > 0 || r.height > 0);
    const x = Math.min(...b.map((r) => r.left)), y = Math.min(...b.map((r) => r.top));
    return { x, y, width: Math.max(...b.map((r) => r.right)) - x, height: Math.max(...b.map((r) => r.bottom)) - y };
  })()`);
  const picture = async (name, mode, clip) => {
    console.log(name, mode, JSON.stringify(clip));
    await shot(path.join(out, `${name}-${mode}.png`), { clip });
  };

  for (const mode of ["light", "dark"]) {
    await scheme(mode);

    // 01: one station picked with a real click, its settings open on the right.
    await editor();
    const card = center(await box('.react-flow__node[data-id="critic"]'));
    await mouse("mousePressed", card.x, card.y);
    await mouse("mouseReleased", card.x, card.y);
    await sleep(1200);
    await zoomTo(1);
    await pan(center(await box('.react-flow__node[data-id="critic"]')), { x: 760, y: 340 });
    await picture("step1", mode, { x: 440, y: 64, width: 840, height: 500 });
    await picture("step1-narrow", mode, { x: 960, y: 64, width: 320, height: 500 });

    // 02: the line map, with the line that goes back.
    await editor();
    await run(`[...document.querySelectorAll('button')].find((e) => e.innerText.trim() === '노선도로 보기').click()`);
    await sleep(1500);
    await zoomTo(0.98);
    await pan(center(await drawing()), { x: 480, y: 480 });
    const map = await drawing();
    if (map.width > 836) throw new Error(`the line map is ${map.width} wide, the picture 840`);
    const top = map.y - 28, height = map.height + 56;
    await picture("step2", mode, { x: map.x + map.width / 2 - 420, y: top, width: 840, height });
    const critic = center(await box('.react-flow__node[data-id="critic"]'));
    await picture("step2-narrow", mode, { x: critic.x - 22, y: top, width: 352, height });
  }

  const started = await api("/runs", "POST", { graph_id: graph.id, inputs: { input: { text: "빛 색에 따라 식물 자라는 게 달랐음. 빨간빛이 제일 빨랐던 것 같음." } } });
  await until(async () => (await api("/runs"))[0]?.status === "completed", 150000, 1000);
  // 03: the finished run with "how it was made" open: the result document and, under it, the line map. One screen.
  for (const mode of ["light", "dark"]) {
    await scheme(mode);
    for (const [name, width] of [["step3", 840], ["step3-narrow", 360]]) {
      await size(width, 900);
      await go(`${origin}/runs/view?id=${started.id}`);
      await sleep(2500);
      await run(`document.querySelector('[data-testid="how-made"]').click()`);
      await sleep(1500);
      const strip = await box('[data-testid="run-strip"]');
      await picture(name, mode, { x: 0, y: 56, width, height: strip.y + strip.height - 56 });
    }
  }
  console.log("done", out);
} finally {
  await browser?.close();
  engine.kill();
  await sleep(1000);
  rmSync(data, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}
