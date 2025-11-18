const Cart = require("../models/Cartmodel");

// Get user cart
const getCart = async (req, res) => {
  try {
    const userId = req.user.id; // from token
    const cart = await Cart.findOne({ userId });
    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add / update item
const addItem = async (req, res) => {
  try {
    const userId = req.user.id; // from token
    const { restaurantId, item } = req.body;

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, restaurantId, items: [item] });
    } else {
      const existing = cart.items.find(
        (i) => i.itemId.toString() === item.itemId
      );
      if (existing) existing.qty += 1;
      else cart.items.push(item);
    }
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Remove an item
const removeItem = async (req, res) => {
  try {
    const userId = req.user.id; // from token
    const { itemId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    cart.items = cart.items.filter((i) => i.itemId.toString() !== itemId);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const userId = req.user.id; // from token
    await Cart.findOneAndDelete({ userId });
    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getCart,
  addItem,
  removeItem,
  clearCart,
};
