const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  location: { type: String },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  image: {
    type: String, // URL or file path
    required: true, // user must have an image
  },
});

module.exports = mongoose.model("User", userSchema);
