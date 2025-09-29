const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");

const { verifyToken, checkRole } = require("../middlewares/authMiddleware"); // assume you have JWT auth

// Create Razorpay order
router.post("/create-order", verifyToken, paymentController.createOrder);

// Verify payment
router.post("/verify-payment", verifyToken, paymentController.verifyPayment);

// Get history for a specific order
router.get(
  "/history/:orderId",
  verifyToken,
  paymentController.getPaymentHistory
);

// Get all payments for logged-in user
router.get("/my-payments", verifyToken, paymentController.getUserPayments);

module.exports = router;
