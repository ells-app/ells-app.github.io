// Facts about the app, read while the site is built. Nothing here is typed by hand.
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { SHOW_STARS } from "../content/text";

const API = "https://api.github.com/repos/ells-app/ells/releases/latest";
const CHANGELOG = "https://raw.githubusercontent.com/ells-app/ells/main/CHANGELOG.md";
const BLOB = "https://github.com/ells-app/ells/blob/main/";

export interface Release { version: string; date: Date; file: string; bytes: number; sha256: string }

async function get(url: string): Promise<Response | null> {
  const token = url.startsWith("https://api.github.com/") ? process.env.GITHUB_TOKEN : undefined;
  try {
    const response = await fetch(url, { headers: token ? { authorization: `Bearer ${token}` } : {}, signal: AbortSignal.timeout(10_000) });
    return response.ok ? response : null;
  } catch {
    return null;
  }
}

async function readRelease(): Promise<Release | null> {
  // ELLS_RELEASE_FILE: a saved API answer, to try the page before a release exists.
  const saved = process.env.ELLS_RELEASE_FILE;
  const data: any = saved ? JSON.parse(readFileSync(saved, "utf8")) : await (await get(API))?.json();
  const asset = data?.assets?.find((a: any) => /^ells-setup-[\w.-]+\.exe$/.test(a.name));
  if (!asset) return null;
  let sha256 = String(asset.digest ?? "").replace(/^sha256:/, "");
  if (!sha256) {
    const sums = data.assets.find((a: any) => a.name === "SHA256SUMS.txt");
    const lines = sums ? await (await get(sums.browser_download_url))?.text() : "";
    sha256 = lines?.split("\n").find((l) => l.includes(asset.name))?.split(/\s+/)[0] ?? "";
  }
  return { version: String(data.tag_name).replace(/^v/, ""), date: new Date(data.published_at), file: asset.name, bytes: asset.size, sha256: sha256.toLowerCase() };
}

// Nothing read over the network may stop the build: whatever cannot be read or understood is left out.
const optional = <T>(value: Promise<T>, fallback: T): Promise<T> => value.catch(() => fallback);

export const release = await optional(readRelease(), null);

// The app's version for the footer: the latest release, or before there is one, what the app's own package says.
async function readVersion(): Promise<string | null> {
  if (release) return release.version;
  const file = "apps/desktop/package.json";
  let source = await (await get(`https://raw.githubusercontent.com/ells-app/ells/main/${file}`))?.text();
  const local = path.resolve(process.cwd(), "../agentloom-public", file);
  if (!source && existsSync(local)) source = readFileSync(local, "utf8");
  return source ? (JSON.parse(source).version ?? null) : null;
}
export const version = await optional(readVersion(), null);

async function readStars(): Promise<number | null> {
  return (await (await get("https://api.github.com/repos/ells-app/ells"))?.json())?.stargazers_count ?? null;
}
export const stars = SHOW_STARS ? await optional(readStars(), null) : null;

function commit(): string {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return (process.env.GITHUB_SHA ?? "").slice(0, 7);
  }
}
export const build = commit();

export interface Entry { date: string; title: string; html: string }

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
marked.use({
  renderer: { html: ({ text }) => escape(text) },
  walkTokens: (token) => {
    if (token.type === "link" && !/^(https?:|#|mailto:)/.test(token.href)) token.href = BLOB + token.href;
  },
});

async function readChangelog(): Promise<Entry[]> {
  // GitHub first. A copy of the app repository next to this one also works (the repository may not be public yet).
  let source = await (await get(CHANGELOG))?.text();
  const local = path.resolve(process.cwd(), "../agentloom-public/CHANGELOG.md");
  if (!source && existsSync(local)) source = readFileSync(local, "utf8");
  return (source ?? "").replaceAll("\r\n", "\n").split(/^## /m).slice(1).map((block) => {
    const [heading, ...body] = block.split("\n");
    const [date, ...title] = heading.split(" — ");
    return { date: date.trim(), title: title.join(" — "), html: marked.parse(body.join("\n")) as string };
  });
}

export const changelog = await optional(readChangelog(), []);
