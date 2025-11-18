const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  location: {
    address: String,
    city: String,
    pincode: String,
  },
});

// Fix for OverwriteModelError
module.exports =
  mongoose.models.Restaurant || mongoose.model("Restaurant", restaurantSchema);
