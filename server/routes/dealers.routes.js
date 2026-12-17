const express = require("express");
const { getPublicDealers } = require("../utils/publicDealers");

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    res.set("Cache-Control", "public, max-age=60, s-maxage=300");
    return res.json(await getPublicDealers());
  } catch (error) {
    console.error("Public dealers directory error:", error);
    return res.status(503).json({ error: "DEALER_DIRECTORY_UNAVAILABLE" });
  }
});

module.exports = router;
