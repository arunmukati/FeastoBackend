const mongoose = require("mongoose");

const restroHistorySchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    name: { type: String, required: true },
    rating: { type: Number, default: 0 },
    costForTwo: { type: String },
    cuisines: [String],
    location: { type: String, required: true },
    timing: { type: String },
    offers: [String],
    foodImages: [String], // will store Cloudinary URLs
    menuImages: [String], // will store Cloudinary URLs
    facilities: [String],
    historyText: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RestroHistory", restroHistorySchema);
