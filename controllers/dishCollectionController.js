import Item from "../models/DishCollection.js";
import mongoose from "mongoose";

// CREATE dish
import Restaurant from "../models/restourentmodel.js";

export const createItem = async (req, res) => {
  try {
    const { restaurantId } = req.params; // get restaurant id from URL

    // Cloudinary multer automatically gives image URL in req.file.path
    const image = req.file ? req.file.path : req.body.image || "";

    const {
      itemName,
      price,
      description,
      discount,
      itemRating,
      totalRating,
      size,
      quantity,
    } = req.body || {};

    if (!itemName) {
      return res
        .status(400)
        .json({ success: false, message: "itemName is required" });
    }

    // Create new Item
    const newItem = new Item({
      image,
      itemName,
      price,
      description,
      discount,
      itemRating,
      totalRating,
      size,
      quantity,
    });

    await newItem.save();

    // ✅ Push new item into restaurant.items[]
    const restaurant = await Restaurant.findByIdAndUpdate(
      restaurantId,
      { $push: { items: newItem._id } },
      { new: true }
    ).populate("items");

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    res.status(201).json({
      success: true,
      message: "Item created and added to restaurant successfully",
      data: { item: newItem, restaurant },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET all items
export const getAllItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.status(200).json({ success: true, count: items.length, items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET single item by ID
// controllers/dishCollectionController.js

// ✅ Get single item by ID
// GET single item
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }
    res.status(200).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
};

// Get all items for a specific restaurant
export const getItemsByRestaurant = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    // find restaurant and populate items
    const restaurant = await Restaurant.findById(restaurantId).populate("items");

    if (!restaurant) {
      return res.status(404).json({ success: false, message: "Restaurant not found" });
    }

    res.status(200).json({
      success: true,
      count: restaurant.items.length,
      items: restaurant.items,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// UPDATE item
export const updateItem = async (req, res) => {
  try {
    const { id } = req.params; // ✅ match your route param

    const updateData = { ...req.body };

    // Handle image update
    if (req.file) {
      updateData.image = req.file.path;
    }

    const item = await Item.findByIdAndUpdate(id, updateData, { new: true });

    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      item,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE item
export const deleteItem = async (req, res) => {
  try {
    const { restaurantId, id } = req.params; // ✅ use id instead of itemId

    const item = await Item.findByIdAndDelete(id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    // Also pull it from restaurant.items[]
    await Restaurant.findByIdAndUpdate(restaurantId, {
      $pull: { items: id },
    });

    res.status(200).json({
      success: true,
      message: "Item deleted and removed from restaurant",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
