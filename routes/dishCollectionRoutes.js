const express = require("express");
const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
  getItemsByRestaurant,
} = require("../controllers/dishCollectionController");

// multer parser
const parser = require("../config/CloudinaryMulter");

const router = express.Router();

router.post("/create-item/:restaurantId", parser.single("image"), createItem);
router.get("/all-items", getAllItems);
router.get("/get-single-item/:id", getItemById);
router.get("/restaurant-items/:restaurantId", getItemsByRestaurant);
router.put("/update-item/:id", parser.single("image"), updateItem);
router.delete("/delete-item/:id", deleteItem);

module.exports = router;
