const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { verifyToken , checkRole} = require("../middlewares/authMiddleware");


// Create order
router.post("/create-order",verifyToken, orderController.createOrder);

// Get all orders
router.get("/get-all-orders",verifyToken, orderController.getAllOrders);

// Get single order by ID
router.get("/single-order/:id", orderController.getOrderById);

// Update order (status or payment)
router.put("/update-order/:id", orderController.updateOrderStatus);

// Get orders by Restaurant ID
router.get("/restaurant/:restaurantId",verifyToken, orderController.getOrdersByRestaurant);

// get order by userId
router.get("/user/all-order",verifyToken, orderController.getOrdersByUser);

// delete order
router.delete("/delete/:id",verifyToken, orderController.deleteOrder);

// PATCH request to update user confirmation
router.put(
  "/:orderId/user-confirmation",
  verifyToken,
  orderController.updateUserConfirmation
);

// PATCH endpoint for user order cancellation
router.put(
  "/:orderId/cancel",
  verifyToken,
  orderController.cancelOrderByUser
);

// all order counting logged user
router.get(
  "/my-orders/count",
  verifyToken,
  orderController.getUserOrdersWithTodayCount
);

//all order today, all restourents, total user.
router.get("/all-counts", verifyToken, orderController.getDashboardCounts);


router.put(
  "/owner-update-status/:orderId", 
  verifyToken, 
  // you can add additional middleware to check owner role
   checkRole(["owner"]),
  orderController.updateOrderStatusByOwner
)

module.exports = router;
