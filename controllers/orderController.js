const Order = require("../models/ordermodel");

// ✅ Create new order
exports.createOrder = async (req, res) => {
  try {
    const { restaurantId, userId, items, paymentMode } = req.body;

    // Calculate total amount
    const totalAmount = items.reduce(
      (sum, item) => sum + item.itemPrice * item.quantity,
      0
    );

    const newOrder = new Order({
      restaurantId,
      userId,
      items,
      totalAmount,
      paymentMode,
      isPaid: false, // default unpaid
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

// ✅ Get all orders (Admin or Restaurant view)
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

// ✅ Get single order by ID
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


// ✅ Get orders by Restaurant ID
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


// ✅ Update order status (restaurant or admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, isPaid } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, isPaid },
      { new: true }
    );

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
