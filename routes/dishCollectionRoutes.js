const express = require("express");
const {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
  getItemsByRestaurant,
} = require("../controllers/dishCollectionController");
const { verifyToken } = require("../middlewares/authMiddleware");

// multer parser
const parser = require("../config/CloudinaryMulter");

const router = express.Router();

router.post("/create-item/:restaurantId",verifyToken, parser.single("image"), createItem);
router.get("/all-items", getAllItems);
router.get("/get-single-item/:id", getItemById);
router.get("/restaurant-items/:restaurantId", getItemsByRestaurant);
router.put("/update-item/:id",verifyToken, parser.single("image"), updateItem);
router.delete("/delete-item/:id",verifyToken, deleteItem);

module.exports = router;
