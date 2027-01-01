// READ-ONLY diagnostic: why do content-creator nominee URLs return 404?
//
// Compares how the sitemap builds nominee URLs (routes/sitemap.routes.js) with
// how the page route resolves them (server/index.js /ranking/:cat/:slug/:nominee).
// It never writes to the database.
//
// Usage (from the repo root, with server/.env present):
//   node server/scripts/diagnose-creator-nominees.js
//   node server/scripts/diagnose-creator-nominees.js https://otulia.com/ranking/contentcreators/<cat>/<nominee> ...

const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const fs = require("fs");

// Register every model so refPath population works.
for (const file of fs.readdirSync(path.join(__dirname, "..", "models"))) {
  if (file.endsWith(".js")) require(path.join(__dirname, "..", "models", file));
}
const RankingCategory = mongoose.model("RankingCategory");

// Copied verbatim from the two code paths being compared.
const sitemapSlugify = (title) => String(title || "").trim().toLowerCase()
  .replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
const routeSlugify = (name) => String(name || "").toLowerCase().trim()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const KNOWN_404S = [
  "https://otulia.com/ranking/contentcreators/cars-reviewers-rankings/the-straight-pipes",
  "https://otulia.com/ranking/contentcreators/luxury-private-jets-creators/prop-clear",
  "https://otulia.com/ranking/contentcreators/watch-content-creators/britt-pearce",
  "https://otulia.com/ranking/contentcreators/luxury-lifestyle-creators/luke-belmar",
  "https://otulia.com/ranking/contentcreators/luxury-travel-content-creators/kara-nate",
  "https://otulia.com/ranking/contentcreators/real-estate-creators/gavren-dochterman",
];

const main = async () => {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI missing (expected in server/.env)");
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });

  const categories = await RankingCategory.find({ type: { $in: ["Content Creator", "Content Creators"] } })
    .populate("assetNominees").populate("dealerNominees").lean();

  console.log(`\n== ${categories.length} content-creator categories ==\n`);
  let problems = 0;
  for (const cat of categories) {
    const asset = (cat.assetNominees || []).filter(Boolean);
    const dealer = (cat.dealerNominees || []).filter(Boolean);
    const routeList = cat.targetType === "Assets" ? asset : dealer;
    console.log(`- ${cat.slug}  status=${cat.status}  targetType=${cat.targetType}  nomineeModel=${cat.nomineeModel}  assetNominees=${asset.length}  dealerNominees=${dealer.length}`);
    if (cat.status !== "Active") console.log("    ! category not Active: route 404s every nominee");
    if (cat.targetType !== "Assets" && asset.length) {
      problems += asset.length;
      console.log(`    ! sitemap lists ${asset.length} assetNominees, but the route reads dealerNominees (targetType=${cat.targetType}) -> all 404`);
    }
    const unresolved = (cat.assetNominees || []).length - asset.length;
    if (unresolved) console.log(`    ! ${unresolved} assetNominees ids do not resolve (deleted nominee documents)`);
    for (const n of asset) {
      const s = sitemapSlugify(n.name);
      const r = routeSlugify(n.name);
      if (s !== r) {
        problems += 1;
        console.log(`    ! slug mismatch "${n.name}": sitemap=${s} route=${r}`);
      }
      if (!routeList.some((x) => String(x._id) === String(n._id))) {
        console.log(`    ! "${n.name}" is in assetNominees but not in the list the route reads`);
      }
    }
  }

  const urls = process.argv.slice(2).length ? process.argv.slice(2) : KNOWN_404S;
  console.log(`\n== Checking ${urls.length} URLs reported as 404 ==\n`);
  for (const url of urls) {
    const m = url.match(/\/ranking\/[^/]+\/([^/]+)\/([^/?#]+)/);
    if (!m) { console.log(`? ${url}: not a nominee URL`); continue; }
    const [, catSlug, nomineeSlug] = m.map((x) => decodeURIComponent(x || "").toLowerCase());
    const cat = categories.find((c) => c.slug === catSlug);
    if (!cat) { console.log(`x ${url}\n    category "${catSlug}" not found (renamed or deleted?)`); continue; }
    if (cat.status !== "Active") { console.log(`x ${url}\n    category status=${cat.status}`); continue; }
    const routeList = (cat.targetType === "Assets" ? cat.assetNominees : cat.dealerNominees || []).filter(Boolean);
    const hit = routeList.find((n) => routeSlugify(n.name) === nomineeSlug || String(n._id) === nomineeSlug);
    if (hit) { console.log(`ok ${url}\n    resolves now to "${hit.name}" (was it fixed since the crawl?)`); continue; }
    const anywhere = [...(cat.assetNominees || []), ...(cat.dealerNominees || [])].filter(Boolean)
      .find((n) => sitemapSlugify(n.name) === nomineeSlug || routeSlugify(n.name) === nomineeSlug);
    console.log(`x ${url}\n    ${anywhere ? `nominee "${anywhere.name}" exists but not in the list the route reads (targetType=${cat.targetType})` : "no nominee with this slug in the category (removed from the ranking?)"}`);
  }

  console.log(`\nStructural problems found: ${problems}`);
  await mongoose.disconnect();
};

main().catch(async (error) => {
  console.error("Diagnostic failed:", error.message);
  await mongoose.disconnect().catch(() => {});
  process.exitCode = 1;
});
