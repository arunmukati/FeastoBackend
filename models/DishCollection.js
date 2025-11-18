const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    image: {
      type: String, // URL or file path
      required: true,
    },
    itemName: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    discount: {
      type: Number,
      default: 0, // percentage
    },
    itemRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalRating: {
      type: Number,
      default: 0,
    },
    size: {
      type: String,
      enum: ["Small", "Medium", "Large"], // like Swiggy variants
      default: "Medium",
    },
    quantity: {
      type: Number,
      default: 1,
      min: 0,
    },
  },
  { timestamps: true }
);

const Item = mongoose.model("Item", itemSchema);
module.exports = Item;