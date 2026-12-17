// Fetches tech headlines from RSS feeds and Hacker News, merges them with src/data/news.json,
// and rewrites that file only when the list of stories has changed.
// Run locally with: npm run news
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { XMLParser } from "fast-xml-parser";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src", "data", "news.json");

const KEEP = 100; // most recent stories kept in the file
const PER_FEED = 15; // stories taken from each RSS feed per run
const HN_LIMIT = 10; // top Hacker News stories per run
const EXCERPT_MAX = 280; // short excerpts only; visitors read the full story at the source

const FEEDS = [
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml" },
  { name: "TechCrunch", url: "https://techcrunch.com/feed/" },
  { name: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index" },
];

const HEADERS = { "User-Agent": "jay-portfolio-news-bot/1.0" };
const xml = new XMLParser({ ignoreAttributes: false, removeNSPrefix: true });

async function get(url) {
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res;
}

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", mdash: "—", ndash: "–", hellip: "…",
};

// Turns feed text (which may contain HTML and entities) into plain text.
function plain(value) {
  const raw = typeof value === "string" ? value : value?.["#text"] ?? "";
  return String(raw)
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x?[0-9a-f]+|\w+);/gi, (match, code) => {
      if (code[0] === "#") {
        const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
        return Number.isNaN(n) ? match : String.fromCodePoint(n);
      }
      return ENTITIES[code] ?? match;
    })
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(text) {
  if (text.length <= EXCERPT_MAX) return text;
  const cut = text.slice(0, EXCERPT_MAX);
  const i = cut.lastIndexOf(" ");
  return (i > 0 ? cut.slice(0, i) : cut) + "…";
}

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

function toIso(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

function makeItem({ title, url, source, category, publishedAt, summary, origin }) {
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 6);
  return {
    id: `${slugify(title)}-${hash}`,
    title,
    url,
    source,
    category,
    publishedAt: toIso(publishedAt),
    summary,
    origin,
  };
}

function feedLink(link) {
  if (typeof link === "string") return link;
  if (Array.isArray(link)) {
    const alt = link.find((l) => l["@_rel"] === "alternate") ?? link[0];
    return alt?.["@_href"] ?? plain(alt);
  }
  return link?.["@_href"] ?? plain(link);
}

function parseFeed(feed, xmlText) {
  const doc = xml.parse(xmlText);
  const entries = doc.rss?.channel?.item ?? doc.feed?.entry ?? [];
  const list = (Array.isArray(entries) ? entries : [entries]).slice(0, PER_FEED);
  return list
    .map((entry) =>
      makeItem({
        title: plain(entry.title),
        url: feedLink(entry.link),
        source: feed.name,
        category: "Tech news",
        publishedAt: entry.pubDate ?? entry.published ?? entry.updated ?? "",
        summary: excerpt(plain(entry.description ?? entry.summary ?? entry.content ?? "")),
        origin: "feed",
      })
    )
    .filter((item) => item.title && item.url);
}

async function fetchFeed(feed) {
  const text = await (await get(feed.url)).text();
  return parseFeed(feed, text);
}

async function fetchHackerNews() {
  const topIds = await (await get("https://hacker-news.firebaseio.com/v0/topstories.json")).json();
  const stories = await Promise.all(
    topIds.slice(0, HN_LIMIT * 2).map((id) =>
      get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
        .then((r) => r.json())
        .catch(() => null)
    )
  );
  return stories
    .filter((s) => s && s.type === "story" && s.title)
    .slice(0, HN_LIMIT)
    .map((s) =>
      makeItem({
        title: plain(s.title),
        url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
        source: "Hacker News",
        category: "Community",
        publishedAt: new Date(s.time * 1000).toISOString(),
        summary: `${s.score ?? 0} points and ${s.descendants ?? 0} comments on Hacker News.`,
        origin: "hackernews",
      })
    );
}

async function readExisting() {
  try {
    return JSON.parse(await readFile(OUT, "utf8"));
  } catch {
    return { items: [] };
  }
}

async function main() {
  const jobs = [["Hacker News", fetchHackerNews], ...FEEDS.map((f) => [f.name, () => fetchFeed(f)])];
  const results = await Promise.allSettled(jobs.map(([, run]) => run()));

  const fresh = [];
  results.forEach((r, i) => {
    if (r.status === "fulfilled") fresh.push(...r.value);
    else console.warn(`Skipped ${jobs[i][0]}: ${r.reason?.message ?? r.reason}`);
  });
  if (fresh.length === 0) throw new Error("No source returned stories. news.json was left unchanged.");

  const existing = (await readExisting()).items ?? [];
  const byId = new Map();
  for (const item of [...fresh, ...existing]) if (!byId.has(item.id)) byId.set(item.id, item);

  const items = [...byId.values()]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, KEEP);

  const previous = (await readExisting()).items ?? [];
  if (JSON.stringify(previous) === JSON.stringify(items)) {
    console.log("No new stories. news.json is unchanged.");
    return;
  }

  const output = { updatedAt: new Date().toISOString(), items };
  await writeFile(OUT, JSON.stringify(output, null, 2) + "\n");
  console.log(`Wrote ${items.length} stories (${fresh.length} fetched this run).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
