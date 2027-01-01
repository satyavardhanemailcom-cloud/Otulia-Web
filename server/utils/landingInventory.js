const CarAsset = require("../models/CarAsset.model");
const EstateAsset = require("../models/EstateAsset.model");
const BikeAsset = require("../models/BikeAsset.model");
const YachtAsset = require("../models/YachtAsset.model");

// Brand and location landing pages (/listings/:topic) are indexable only when
// they show active sale inventory. The page route (server/index.js) and the
// sitemap both use this module so the two rules cannot drift apart.
const landingModels = { car: CarAsset, estate: EstateAsset, bike: BikeAsset, yacht: YachtAsset };

// Hand-built landing pages (client/src/App.jsx routes under /listings/).
const STATIC_LANDING_SLUGS = [
  "private-islands", "balearic-islands", "costa-del-sol", "french-riviera", "tuscany",
  "amsterdam", "atlanta", "austin", "benahavis", "beverly-hills",
  "australia", "british-virgin-islands", "canada", "cayman-islands", "france",
  "germany", "greece", "india", "ireland", "monaco",
  "ferrari", "aston-martin", "koenigsegg", "lamborghini", "bugatti",
  "maserati", "pagani", "porsche", "rolls-royce", "bugatti-chiron",
];

const slugify = (value = "") => String(value)
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const landingTopicFilter = (topic) => {
  const words = String(topic || "").toLowerCase().replace(/-/g, " ");
  const expression = new RegExp(escapeRegex(words), "i");
  return {
    status: "Active",
    type: "Sale",
    $or: [
      { title: expression },
      { brand: expression },
      { location: expression },
      { "specification.city": expression },
      { "specification.country": expression },
    ],
  };
};

const CACHE_MS = 10 * 60 * 1000;
const cache = new Map();

// Most recent updatedAt among matching active listings, or null when the
// landing page has no inventory (and is therefore noindexed).
const landingLastUpdated = async (topic) => {
  const key = String(topic || "").toLowerCase();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.value;
  const filter = landingTopicFilter(key);
  const latest = await Promise.all(Object.values(landingModels).map((Model) =>
    Model.findOne(filter).select("updatedAt").sort({ updatedAt: -1 }).lean()));
  const dates = latest.filter(Boolean).map((doc) => new Date(doc.updatedAt || 0).valueOf());
  const value = dates.length ? new Date(Math.max(...dates)) : null;
  cache.set(key, { at: Date.now(), value });
  return value;
};

// Car brand pages are rendered by DynamicCarBrandPage for any brand in the
// curated filter taxonomy or on a saved car listing (same sources as
// /api/assets/car-taxonomy, minus the external catalog). Anything else under
// /listings/ is not a landing page and returns 404.
let brandCache = { at: 0, slugs: null };
const carBrandSlugs = async () => {
  if (brandCache.slugs && Date.now() - brandCache.at < CACHE_MS) return brandCache.slugs;
  let taxonomyBrands = [];
  try {
    const carFilterOptions = require("../../client/src/json/car_filter_options.json");
    taxonomyBrands = Object.values(carFilterOptions).flatMap((group) => Object.keys(group || {}));
  } catch (error) {
    console.error("Landing whitelist: car filter taxonomy unavailable:", error.message);
  }
  const databaseBrands = await CarAsset.distinct("brand");
  // Cars_Section builds brand slugs with "&" -> "and"; accept both spellings.
  const names = [...taxonomyBrands, ...databaseBrands].filter((name) => typeof name === "string");
  const slugs = new Set([...names.map(slugify), ...names.map((name) => slugify(name.replace(/&/g, "and")))].filter(Boolean));
  brandCache = { at: Date.now(), slugs };
  return slugs;
};

const isApprovedLandingTopic = async (topic) => {
  const slug = String(topic || "").toLowerCase();
  if (STATIC_LANDING_SLUGS.includes(slug)) return true;
  return (await carBrandSlugs()).has(slug);
};

module.exports = {
  STATIC_LANDING_SLUGS,
  landingModels,
  landingTopicFilter,
  landingLastUpdated,
  isApprovedLandingTopic,
};
