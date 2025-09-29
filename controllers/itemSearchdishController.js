const Restaurant = require("../models/itemSearchdishModel");

// Get restaurant details by ID (without items)
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).select(
      "name description location"
    );

    if (!restaurant) {
      return res
        .status(404)
        .json({ success: false, message: "Restaurant not found" });
    }

    res.json({ success: true, restaurant });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Search restaurants by item name
exports.searchRestaurantsByItem = async (req, res) => {
  try {
    const { item } = req.query;
    if (!item) {
      return res
        .status(400)
        .json({ success: false, message: "Item query is required" });
    }

    const restaurants = await Restaurant.find({
      "items.name": { $regex: item, $options: "i" }, // case-insensitive search
    }).select("name description location");

    res.json({ success: true, restaurants });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
