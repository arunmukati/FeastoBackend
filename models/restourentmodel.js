const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    images: [{ type: String }],
    description: { type: String },
    location: {
      address: { type: String, required: true },
      area: { type: String },
      city: { type: String, required: true },
      pincode: { type: String },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    rating: { type: Number, default: 0 },
    type: { type: String, required: true },
    category: { type: String, required: true },
    deliveryTime: { type: Number, required: true },
    deliveryCharge: { type: Number, required: true },
    timing: {
      open: { type: String, required: true },
      close: { type: String, required: true },
    },
    offers: [{ type: String }],
    isPureVeg: { type: Boolean, default: false },
    isOpen: { type: Boolean, default: true },
    isClose: { type: Boolean, default: false },
    popularDishes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Dish" }],
    ratingCount: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
