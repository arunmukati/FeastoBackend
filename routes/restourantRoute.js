const express = require("express");
const router = express.Router();
const parser = require("../config/CloudinaryMulter");
const restaurantController = require("../controllers/restourantController");
const { verifyToken, checkRole } = require("../middlewares/authMiddleware.js");

// create restaurant (only owners)
router.post(
  "/create-restaurant",
  verifyToken,
  checkRole(["admin", "owner"]),
  parser.fields([
    { name: "images", maxCount: 5 }, // Restaurant images
    { name: "popularDishes", maxCount: 10 }, // Popular dish images
  ]),
  restaurantController.createRestaurant
);

// Public - search by name
router.get("/byname/:name", restaurantController.getRestaurantByName);

// Owner-specific restaurants
router.get(
  "/allrestro",
  verifyToken,
  checkRole(["admin","owner"]) ,
  restaurantController.getAllRestaurants
);

// Public - all restaurants
router.get("/user-allrestro", restaurantController.getAllUsersRestaurants);

// Public - get by id
router.get("/:id", restaurantController.getRestaurantById);

// Update restaurant (only owners)
router.put(
  "/update/:id",
  verifyToken,
  checkRole(["owner"]),
  parser.array("images", 5),
  restaurantController.updateRestaurant
);

// Delete restaurant (only owners)
router.delete(
  "/delete/:id",
  verifyToken,
  checkRole(["owner"]),
  restaurantController.deleteRestaurant
);

module.exports = router;
