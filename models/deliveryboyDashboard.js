const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    zone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    imageUrl: {
      type: String, // Cloudinary image URL
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
