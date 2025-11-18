const mongoose = require("mongoose");

const dishesSchema = new mongoose.Schema({
  imagedish: {
    type: String,
    default: "",
  },
  dishName: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("dishItem", dishesSchema);
