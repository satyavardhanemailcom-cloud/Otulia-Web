const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const RankingCategory = require("../models/RankingCategory.model");
const ContentCreatorNominee = require("../models/ContentCreatorNominee.model");
const { CONTENT_CREATOR_CATEGORIES } = require("../data/contentCreatorsData");

async function seedContentCreators() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in server/.env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  // Replace only Content Creator categories & nominees (preserve Cars, Real Estate, Bikes, Yachts)
  const existingCreatorCategories = await RankingCategory.find({
    type: { $in: ["Content Creator", "Content Creators"] },
  }).select("_id");
  const existingCatIds = existingCreatorCategories.map((c) => c._id);

  if (existingCatIds.length > 0) {
    await ContentCreatorNominee.deleteMany({ category: { $in: existingCatIds } });
    await RankingCategory.deleteMany({ _id: { $in: existingCatIds } });
    console.log(`Removed ${existingCatIds.length} previous Content Creator categories`);
  }

  // Also clean any orphaned ContentCreatorNominee docs
  await ContentCreatorNominee.deleteMany({});

  let totalCreators = 0;
  for (const item of CONTENT_CREATOR_CATEGORIES) {
    const category = new RankingCategory(item.category);
    await category.save();
    console.log(`Saved Category: ${category.title} (${category.slug})`);

    const nomineeIds = [];
    for (const nomData of item.nominees) {
      const { _rawCounts, ...cleanNominee } = nomData;
      const nominee = new ContentCreatorNominee({
        ...cleanNominee,
        category: category._id,
      });
      await nominee.save();
      nomineeIds.push(nominee._id);
      totalCreators += 1;
    }

    category.assetNominees = nomineeIds;
    await category.save();
    console.log(` - Linked ${nomineeIds.length} creators`);
  }

  console.log(`Content Creator seeding completed: ${CONTENT_CREATOR_CATEGORIES.length} categories, ${totalCreators} creators.`);
  await mongoose.disconnect();
  process.exit(0);
}

seedContentCreators().catch((err) => {
  console.error("Content Creator seeding error:", err);
  process.exit(1);
});
