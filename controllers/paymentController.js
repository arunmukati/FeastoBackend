const razorpay = require("../config/razorpay");
const Payment = require("../models/paymentModel");
const User = require("../models/User");
const crypto = require("crypto");

// ✅ Create Razorpay Order
// exports.createOrder = async (req, res) => {
//   try {
//     const { amount, orderId } = req.body;
//     const userId = req.user.id; // from auth middleware

//     // Fetch user info
//     const user = await User.findById(userId);
//     if (!user)
//       return res
//         .status(404)
//         .json({ success: false, message: "User not found" });

//     // Create Razorpay order
//     const options = {
//       amount: amount * 100, // paise
//       currency: "INR",
//       receipt: `order_rcptid_${orderId}`,
//     };

//     const order = await razorpay.orders.create(options);

//     // Save Payment record
//     const payment = new Payment({
//       orderId,
//       userId,
//       razorpayOrderId: order.id,
//       amount,
//       status: "Created",
//       email: user.email,
//       contact: user.phone,
//       history: [{ status: "Created", description: "Payment order created" }],
//     });

//     await payment.save();

//     res.status(201).json({
//       success: true,
//       order,
//       user: { name: user.name, email: user.email, contact: user.phone },
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// ✅ Verify Payment Signature

// ✅ Verify Razorpay Payment

exports.createOrder = async (req, res) => {
  try {
    const { amount, orderId } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    const options = {
      amount: amount * 100, // 💡 PROBLEM: you're multiplying again
      currency: "INR",
      receipt: `order_rcptid_${orderId}`,
    };

    const order = await razorpay.orders.create(options);

    const payment = new Payment({
      orderId,
      userId,
      razorpayOrderId: order.id,
      amount, // ⚡ here amount is saved without *100
      status: "Created",
      email: user.email,
      contact: user.phone,
      history: [{ status: "Created", description: "Payment order created" }],
    });

    await payment.save();

    res.status(201).json({
      success: true,
      order,
      user: { name: user.name, email: user.email, contact: user.phone },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const razorpayInstance = require("../config/razorpay");
console.log(razorpayInstance)

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "Missing payment details" });
    }

    // 1️⃣ Verify signature
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Invalid signature" });
    }

    // 2️⃣ Fetch actual payment from Razorpay
    const razorpayPayment = await razorpayInstance.payments.fetch(razorpay_payment_id);

    let newStatus = "Failed";
    if (razorpayPayment.status === "captured") {
      newStatus = "Paid";
    } else if (razorpayPayment.status === "authorized") {
      newStatus = "Authorized"; // waiting for capture
    }

    // 3️⃣ Update DB
    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: newStatus,
        $push: { history: { status: newStatus, description: `Payment ${newStatus}` } },
      },
      { new: true }
    ).populate("userId", "name email phone");

    res.json({
      success: true,
      message: `Payment ${newStatus}`,
      payment,
    });
  } catch (error) {
    console.error("Verify Payment Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};




// ✅ Get Payment History (per order or per user)
exports.getPaymentHistory = async (req, res) => {
  try {
    const { orderId } = req.params;
    const payments = await Payment.find({ orderId })
      .populate("userId", "name email phone")
      .sort({ createdAt: -1 });

    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get All Payments for a User
exports.getUserPayments = async (req, res) => {
  try {
    const userId = req.user.id;
    const payments = await Payment.find({ userId })
      .populate("orderId")
      .sort({ createdAt: -1 });

    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
