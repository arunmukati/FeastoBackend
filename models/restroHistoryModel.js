import mongoose from "mongoose";

const restroHistorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, default: 0 },
    costForTwo: { type: String },
    cuisines: [String],
    location: { type: String, required: true },
    timing: { type: String },
    offers: [String],
    foodImages: [String],
    menuImages: [String],
    facilities: [String],
  },
  { timestamps: true }
);

const RestroHistory = mongoose.model("RestroHistory", restroHistorySchema);

export default RestroHistory;
