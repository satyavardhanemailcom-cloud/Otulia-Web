const mongoose = require("mongoose");

const rankingNominationSchema = new mongoose.Schema(
  {
    categoryType: {
      type: String,
      default: "Content Creator",
      trim: true,
    },
    categorySlug: {
      type: String,
      default: "",
      trim: true,
    },
    nomineeName: {
      type: String,
      required: true,
      trim: true,
    },
    reason: {
      type: String,
      default: "",
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RankingNomination", rankingNominationSchema);
