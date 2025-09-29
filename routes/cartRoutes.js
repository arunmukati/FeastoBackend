const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const { verifyToken } = require("../middlewares/authMiddleware");

// Get user cart
router.get("/get-cart", verifyToken, cartController.getCart);

// Add / update item
router.post("/add-update-item", verifyToken, cartController.addItem);

// Remove an item by itemId
router.delete("/:itemId", verifyToken, cartController.removeItem);

// Clear entire cart
router.delete("/item-delete", verifyToken, cartController.clearCart);

module.exports = router;
