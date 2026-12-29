// A headless Edge driven over its debugging protocol: just enough to open pages and take pictures.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const EDGE = process.env.EDGE_PATH ?? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function until(check, ms = 30000, step = 200) {
  const end = Date.now() + ms;
  let last;
  while (Date.now() < end) {
    try {
      const value = await check();
      if (value) return value;
    } catch (error) {
      last = error;
    }
    await sleep(step);
  }
  throw new Error(`timed out${last ? `: ${last.message}` : ""}`);
}

export async function openBrowser({ width, height, scale = 1 }) {
  const profile = mkdtempSync(path.join(tmpdir(), "ells-edge-"));
  const child = spawn(EDGE, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
  const portFile = path.join(profile, "DevToolsActivePort");
  const port = await until(() => existsSync(portFile) && readFileSync(portFile, "utf8").split("\n")[0]);
  const target = await until(async () => (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"));
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const waiting = new Map();
  const problems = [];
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.method === "Runtime.exceptionThrown") problems.push(message.params.exceptionDetails.text);
    if (message.method === "Network.loadingFailed") problems.push(message.params.errorText);
    waiting.get(message.id)?.(message);
    waiting.delete(message.id);
  };
  const send = (method, params = {}) => new Promise((resolve) => { waiting.set(++id, resolve); ws.send(JSON.stringify({ id, method, params })); });
  await send("Runtime.enable");
  await send("Page.enable");
  const size = (w, h, s = scale) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: s, mobile: w < 768 });
  await size(width, height);
  const run = async (expression) => {
    const m = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (m.result?.exceptionDetails) throw new Error(m.result.exceptionDetails.exception?.description ?? "script failed");
    return m.result?.result?.value;
  };
  const go = async (url) => {
    await send("Page.navigate", { url });
    await sleep(300);
    await until(() => run("document.readyState === 'complete' && !!document.body"));
    await run("document.fonts.ready.then(() => true)");
    await sleep(500);
  };
  // Pictures are of the still page unless motion is asked for.
  const scheme = (value, motion = "reduce") => send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value }, { name: "prefers-reduced-motion", value: motion }] });
  const shot = async (file, { fullPage = false, clip } = {}) => {
    const m = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: fullPage, ...(clip && { clip: { ...clip, scale: 1 } }) });
    writeFileSync(file, Buffer.from(m.result.data, "base64"));
  };
  const close = async () => {
    await send("Browser.close");
    ws.close();
    await sleep(800);
    child.kill();
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
  };
  return { send, size, run, go, scheme, shot, close, problems };
}
