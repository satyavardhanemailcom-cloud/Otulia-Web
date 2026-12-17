const User = require("../models/User.model");

const dealerSlug = (value = "") => String(value)
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const getPublicDealers = async () => {
  const users = await User.find({
    role: "agent",
    isVerified: true,
    verificationStatus: "Verified",
    "company.companyName": { $type: "string", $ne: "" },
  })
    .select("name profilePicture company.companyName company.companyLogo company.description company.address company.website")
    .sort({ "company.companyName": 1, name: 1 })
    .limit(200)
    .lean();

  const seenSlugs = new Set();
  return users.flatMap((user) => {
    const companyName = String(user.company?.companyName || "").trim();
    const slug = dealerSlug(companyName);
    if (!companyName || !slug || seenSlugs.has(slug)) return [];
    seenSlugs.add(slug);

    return [{
      name: companyName,
      slug,
      logo: user.company?.companyLogo || user.profilePicture || "",
      description: String(user.company?.description || "").replace(/\s+/g, " ").trim().slice(0, 400),
      address: String(user.company?.address || "").replace(/\s+/g, " ").trim().slice(0, 160),
      website: String(user.company?.website || "").trim().slice(0, 200),
    }];
  });
};

module.exports = { dealerSlug, getPublicDealers };
