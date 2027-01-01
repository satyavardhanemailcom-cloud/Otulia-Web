#!/usr/bin/env node
// SEO smoke check: crawls every URL in the sitemap index and checks the RAW
// server HTML (what non-JS crawlers see) for status, title, description,
// canonical, H1 and robots directives.
//
// Usage:
//   npm run seo:check                                  # against http://localhost:5000
//   npm run seo:check -- --base https://otulia.com     # against production
//   npm run seo:check -- --limit 200 --concurrency 4 --out seo-report.json
//
// Exit code 1 if any URL has an error-level issue.

import { writeFile } from "node:fs/promises";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const BASE = opt("base", "http://localhost:5000").replace(/\/$/, "");
const PROD = "https://otulia.com";
const LIMIT = Number(opt("limit", "0")) || Infinity;
const CONCURRENCY = Math.max(1, Number(opt("concurrency", "4")));
const OUT = opt("out", "seo-report.json");
const TIMEOUT_MS = 20000;

// Sitemap <loc> hosts depend on CLIENT_URL (e.g. http://localhost locally,
// https://otulia.com in production), so every URL is compared and fetched by path.
const pathOf = (url) => {
  try {
    const u = new URL(url, PROD);
    return `${u.pathname.replace(/\/+$/, "") || "/"}${u.search}`;
  } catch {
    return url;
  }
};
const toBase = (url) => `${BASE}${pathOf(url)}`;

const get = async (url) => {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      redirect: "manual",
      signal: ctrl.signal,
      headers: { "User-Agent": "OtuliaSEOCheck/1.0 (+https://otulia.com)" },
    });
    const body = await res.text();
    return { status: res.status, headers: res.headers, body };
  } finally {
    clearTimeout(timer);
  }
};

const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].replace(/&amp;/g, "&"));

const collectUrls = async () => {
  let index;
  try {
    index = await get(`${BASE}/sitemap.xml`);
  } catch (error) {
    throw new Error(`cannot reach ${BASE} (${error.cause?.code || error.message}). Is the backend running? Use --base http://localhost:5000, not the Vite port 5173.`);
  }
  if (!/<(urlset|sitemapindex)/i.test(index.body)) {
    throw new Error(`${BASE}/sitemap.xml is not XML. If this is the Vite dev server (5173), point --base at the backend (http://localhost:5000).`);
  }
  if (index.status !== 200) throw new Error(`sitemap.xml returned ${index.status}`);
  const entries = locs(index.body);
  const isIndex = /<sitemapindex/i.test(index.body);
  const sitemaps = isIndex ? entries : [];
  const urls = isIndex ? [] : entries;
  const sitemapReport = [];
  for (const sm of sitemaps) {
    const res = await get(toBase(sm)).catch((error) => ({ status: 0, body: "", error }));
    const found = res.status === 200 ? locs(res.body) : [];
    sitemapReport.push({ sitemap: sm, status: res.status, urls: found.length });
    urls.push(...found);
  }
  return { urls: [...new Set(urls)], sitemapReport };
};

const attr = (tag, name) => tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"))?.[1];
const metaContent = (html, selector) => {
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]).find((t) => selector.test(t));
  return tag ? attr(tag, "content") : undefined;
};

const checkUrl = async (url) => {
  const issues = [];
  const add = (level, message) => issues.push({ level, message });
  let res;
  try {
    res = await get(toBase(url));
  } catch (error) {
    return { url, status: 0, issues: [{ level: "error", message: `fetch failed (${toBase(url)}): ${error.cause?.code || error.message}` }] };
  }

  if (res.status >= 300 && res.status < 400) {
    add("error", `in sitemap but redirects (${res.status}) to ${res.headers.get("location")}`);
    return { url, status: res.status, issues };
  }
  if (res.status !== 200) {
    add("error", `in sitemap but returns ${res.status}`);
    return { url, status: res.status, issues };
  }

  const html = res.body;
  const head = html.split(/<\/head>/i)[0] || "";
  const title = head.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
  const description = metaContent(head, /name\s*=\s*"description"/i);
  const robots = metaContent(head, /name\s*=\s*"robots"/i) || "";
  const xRobots = res.headers.get("x-robots-tag") || "";
  const canonicalTags = [...head.matchAll(/<link\b[^>]*rel\s*=\s*"canonical"[^>]*>/gi)].map((m) => attr(m[0], "href"));
  const h1s = (html.match(/<h1\b/gi) || []).length;

  if (!title) add("error", "missing <title>");
  else if (title.length > 65) add("warn", `title is ${title.length} chars (aim for <= 60)`);
  if (!description) add("error", "missing meta description");
  else if (description.length < 70 || description.length > 170) add("warn", `description is ${description.length} chars (aim for 140-160)`);
  if (/noindex/i.test(robots) || /noindex/i.test(xRobots)) add("error", "in sitemap but noindex");
  if (canonicalTags.length === 0) add("error", "missing canonical");
  if (canonicalTags.length > 1) add("error", `${canonicalTags.length} canonical tags`);
  if (canonicalTags.length === 1 && pathOf(canonicalTags[0]) !== pathOf(url)) {
    add("error", `canonical ${canonicalTags[0]} != sitemap URL`);
  } else if (canonicalTags.length === 1 && !/^https:\/\/otulia\.com\//.test(canonicalTags[0])) {
    add("warn", `canonical not on https://otulia.com: ${canonicalTags[0]}`);
  }
  if (h1s === 0) add("warn", "no <h1> in raw HTML");
  if (h1s > 1) add("warn", `${h1s} <h1> tags in raw HTML`);
  if (/name\s*=\s*"keywords"/i.test(head)) add("info", "meta keywords present");

  return { url, status: res.status, title, description, canonical: canonicalTags[0], h1s, issues };
};

const run = async () => {
  console.log(`SEO check against ${BASE}`);
  const { urls, sitemapReport } = await collectUrls();
  for (const s of sitemapReport) console.log(`  ${s.status} ${s.sitemap} (${s.urls} URLs)`);
  const queue = urls.slice(0, LIMIT);
  console.log(`Checking ${queue.length} of ${urls.length} URLs, concurrency ${CONCURRENCY}\n`);

  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (next < queue.length) {
      const url = queue[next++];
      const r = await checkUrl(url);
      results.push(r);
      if (results.length % 50 === 0) console.log(`  ...${results.length}/${queue.length}`);
    }
  }));

  const count = (level) => results.filter((r) => r.issues.some((i) => i.level === level)).length;
  const byMessage = {};
  for (const r of results) for (const i of r.issues) {
    const key = `${i.level}: ${i.message.replace(/https?:\/\/\S+/g, "<url>").replace(/\d+ chars/, "N chars")}`;
    byMessage[key] = (byMessage[key] || 0) + 1;
  }

  console.log("\nIssues by type:");
  for (const [k, v] of Object.entries(byMessage).sort((a, b) => b[1] - a[1])) console.log(`  ${String(v).padStart(5)}  ${k}`);
  console.log(`\nURLs checked: ${results.length}`);
  console.log(`URLs with errors: ${count("error")}`);
  console.log(`URLs with warnings: ${count("warn")}`);
  console.log(`Clean URLs: ${results.filter((r) => !r.issues.some((i) => i.level !== "info")).length}`);

  await writeFile(OUT, JSON.stringify({ base: BASE, checkedAt: new Date().toISOString(), sitemaps: sitemapReport, summary: byMessage, results }, null, 2));
  console.log(`\nFull report: ${OUT}`);
  process.exitCode = count("error") ? 1 : 0;
};

run().catch((error) => {
  console.error(`SEO check failed: ${error.message}`);
  process.exitCode = 2;
});
