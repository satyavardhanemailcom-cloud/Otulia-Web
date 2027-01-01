// Search title and meta description for listing pages (/asset/:category/:slug).
// Shared by client/src/components/SEO.jsx and the server render in
// server/index.js (loaded there with a dynamic import), so both emit the same
// tags. Plain JS only: no JSX, no browser or Node APIs.

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;

const clean = (value) => String(value ?? "")
  .replace(/\s*\|\s*/g, ", ")
  .replace(/\s+/g, " ")
  .replace(/^[,\s]+|[,\s]+$/g, "")
  .trim();

// Shorten at a word boundary and mark the cut.
const cut = (text, max) => {
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const space = slice.lastIndexOf(" ");
  const base = space > max * 0.6 ? slice.slice(0, space) : slice;
  return `${base.replace(/[\s,.;:\u2013-]+$/, "")}\u2026`;
};

// A short place name for the title: the city when known, otherwise taken from
// the free-text location ("Dealer Name, Dubai, United Arab Emirates" -> "Dubai",
// "Miami, FL, USA" -> "Miami", "Dubai Marina, United Arab Emirates" -> "Dubai Marina").
export const listingPlace = ({ location, city, country } = {}) => {
  const cityName = clean(city);
  if (cityName) return cityName;
  const parts = clean(location).split(",").map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return clean(country);
  if (parts.length <= 2) return parts[0];
  let index = parts.length - 2;
  if (/^[A-Z]{2}$/.test(parts[index]) && index > 0) index -= 1;
  return parts[index];
};

export const listingPriceText = ({ price, isPriceOnRequest, type } = {}) => {
  if (isPriceOnRequest) return "Price on request.";
  const amount = Number(price);
  if (type === "Rent" || !Number.isFinite(amount) || amount <= 0) return "";
  return `USD ${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}.`;
};

// "2025 Mercedes-Benz G63 AMG for Sale in Dubai | Otulia", dropping the place,
// then shortening the name, when the title would run past 60 characters.
export const listingSearchTitle = ({ name, type, place } = {}) => {
  const listingName = clean(name) || "Luxury Listing";
  const purpose = type === "Rent" ? " for Rent" : " for Sale";
  const suffix = " | Otulia";
  const withPlace = `${listingName}${purpose}${place ? ` in ${clean(place)}` : ""}${suffix}`;
  if (withPlace.length <= TITLE_MAX) return withPlace;
  const withoutPlace = `${listingName}${purpose}${suffix}`;
  if (withoutPlace.length <= TITLE_MAX) return withoutPlace;
  return `${cut(listingName, TITLE_MAX - purpose.length - suffix.length)}${purpose}${suffix}`;
};

// "<name> for sale in <place>. USD 925,800. <start of the listing description>…"
export const listingSearchDescription = ({ name, type, place, priceText, description } = {}) => {
  const purpose = type === "Rent" ? "for rent" : "for sale";
  const lead = `${clean(name) || "Luxury listing"} ${purpose}${place ? ` in ${clean(place)}` : ""}.`;
  return cut([lead, priceText, clean(description)].filter(Boolean).join(" "), DESCRIPTION_MAX);
};
