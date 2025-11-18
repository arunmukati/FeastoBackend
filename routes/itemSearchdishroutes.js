const express = require("express");
const router = express.Router();
const restaurantController = require("../controllers/itemSearchdishController");

// Get restaurant details by ID (without items)
router.get("/:id", restaurantController.getRestaurantById);

// Search restaurants by item name
// Example: /api/restaurants/search?item=Pizza
router.get("/search", restaurantController.searchRestaurantsByItem);

module.exports = router;
