const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

// Create order
router.post("/create-order", orderController.createOrder);

// Get all orders
router.get("/get-all-orders", orderController.getAllOrders);

// Get single order by ID
router.get("/single-order/:id", orderController.getOrderById);

// Update order (status or payment)
router.put("/update-order/:id", orderController.updateOrderStatus);

// Get orders by Restaurant ID
router.get("/restaurant/:restaurantId", orderController.getOrdersByRestaurant);

module.exports = router;
