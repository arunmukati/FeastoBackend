const Order = require("../models/ordermodel");
const mongoose = require("mongoose");
const Restaurant = require("../models/restourentmodel");

const User = require("../models/User"); // ✅ add User model
//Create new order
exports.createOrder = async (req, res) => {
  try {
    const { restaurantId, items, paymentMode, address } = req.body;
    const userId = req.user.id; // ✅ from token

    if (!restaurantId) {
      return res.status(400).json({
        success: false,
        message: "Restaurant ID is required",
      });
    }

    if (!address) {
      return res.status(400).json({
        success: false,
        message: "Delivery address is required",
      });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one item is required",
      });
    }

    // Calculate total amount
    const totalAmount = items.reduce(
      (sum, item) => sum + item.itemPrice * item.quantity,
      0
    );

    const newOrder = new Order({
      restaurantId,
      userId, // ✅ always from token
      items,
      totalAmount,
      paymentMode,
      isPaid: false,
      address,
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: savedOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


//Get all orders (Admin or Restaurant view)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("restaurantId", "name")
      .populate("userId", "name email")
      .populate("items.itemId", "name price");

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//Get single order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("restaurantId", "name")
      .populate("userId", "name email")
      .populate("items.itemId", "name price");

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//Get orders by Restaurant ID
exports.getOrdersByRestaurant = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const orders = await Order.find({ restaurantId })
      .populate("restaurantId", "name")
      .populate("userId", "name email")
      .populate("items.itemId", "name price");

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No orders found for this restaurant",
      });
    }

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update order status (restaurant or admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, isPaid, address } = req.body;

    const updateData = { status, isPaid };
    if (address) {
      updateData.address = address; // update address if provided
    }

    const order = await Order.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      data: order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get orders by User ID
exports.getOrdersByUser = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ from token

    // Fetch orders for the logged-in user
    const orders = await Order.find({ userId })
      .populate("restaurantId", "name") // populate restaurant name
      .populate("userId", "name email") // populate user info
      .populate("items.itemId", "name price") // populate item details
      .sort({ createdAt: -1 }); // latest orders first

    if (!orders || orders.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No orders found for this user",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    console.error("Error in getOrdersByUser:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};


//Delete order by ID
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
      data: order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// ✅ Update user confirmation (Confirm or Cancel) by logged-in user
exports.updateUserConfirmation = async (req, res) => {
  try {
    // ✅ get orderId from params
    const orderId = req.params.orderId || req.params.id;
    const { userConfirmation } = req.body;

    if (!orderId) {
      return res
        .status(400)
        .json({ success: false, message: "orderId param is required" });
    }

    // ✅ get userId from decoded JWT (verifyToken middleware)
    const userId = req.user.id;

    // Validate input
    if (!["Pending", "Confirmed", "Cancelled"].includes(userConfirmation)) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid userConfirmation value. Allowed: Pending, Confirmed, Cancelled",
      });
    }

    // Find order by id
    const order = await Order.findById(orderId);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    // ✅ Check ownership using userId from token
    if (order.userId.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this order",
      });
    }

    // Update confirmation and status
    order.userConfirmation = userConfirmation;
    if (userConfirmation === "Cancelled") order.status = "Cancelled";
    else if (userConfirmation === "Confirmed") order.status = "Confirmed";

    await order.save();

    return res.status(200).json({
      success: true,
      message: "User confirmation updated successfully",
      data: order,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};




// ✅ Cancel order by logged-in user
// Cancel order by user (with optional reason)
exports.cancelOrderByUser = async (req, res) => {
  try {
    const orderId = req.params.orderId || req.params.id;
    if (!orderId) {
      return res.status(400).json({ success: false, message: "orderId param is required" });
    }

    // ✅ Get userId from JWT
    const userId = req.user.id;
    const { reason } = req.body; // optional reason

    // Find order
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    // ✅ Ownership or admin check
    const isOwner = order.userId && order.userId.toString() === userId.toString();
    const isAdmin = req.user.role && req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this order",
      });
    }

    // ✅ Prevent cancelling delivered/cancelled orders
    if (order.status === "Delivered") {
      return res.status(400).json({ success: false, message: "Cannot cancel an order that is already delivered" });
    }
    if (order.status === "Cancelled") {
      return res.status(400).json({ success: false, message: "Order is already cancelled" });
    }

    // ✅ Update order
    order.status = "Cancelled";
    order.userConfirmation = "Cancelled";
    order.userCancellationReason = reason || "No reason provided";

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      data: order,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


// total order count
// Get total number of orders for logged-in user
exports.getUserOrdersWithTodayCount = async (req, res) => {
  try {
    const userId = req.user.id; // from auth middleware
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User not authenticated",
      });
    }

    // All previous orders
    const allOrders = await Order.find({ userId }).sort({ createdAt: -1 });

    // Today's date range
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    // Today's orders count
    const todayOrdersCount = await Order.countDocuments({
      userId,
      createdAt: { $gte: startOfToday, $lte: endOfToday },
    });

    // Total orders count
    const totalOrdersCount = allOrders.length;

    res.status(200).json({
      success: true,
      totalOrders: totalOrdersCount,
      todayOrdersCount,
      orders: allOrders,
    });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};


// GET dashboard counts
// GET dashboard counts (only numbers)
exports.getDashboardCounts = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalRestaurants = await Restaurant.countDocuments();
    // Count total orders for today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const totalTodayOrders = await Order.countDocuments({
      createdAt: { $gte: startOfToday, $lte: endOfToday },
    });

    res.status(200).json({
      success: true,
      totalUsers,
      totalRestaurants,
      totalTodayOrders,
    });
  } catch (error) {
    console.error("Error fetching dashboard counts:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};



// Update order status by owner/restaurant
exports.updateOrderStatusByOwner = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    // Validate orderId and status
    if (!orderId) {
      return res
        .status(400)
        .json({ success: false, message: "Order ID is required" });
    }

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Preparing",
      "Out for delivery",
      "Delivered",
      "Cancelled",
    ];
    if (!status || !allowedStatuses.includes(status)) {
      return res
        .status(400)
        .json({
          success: false,
          message: `Status must be one of: ${allowedStatuses.join(", ")}`,
        });
    }

    // Find order
    const order = await Order.findById(orderId);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    // Update status
    order.status = status;
    await order.save();

    return res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`,
      order,
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};
