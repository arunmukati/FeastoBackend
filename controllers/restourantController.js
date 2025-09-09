const restaurantModel = require("../models/restourentmodel");

// Create restaurant
exports.createrestourent = async (req, res) => {
  try {
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map((file) => file.path);
    }

    const restaurant = new restaurantModel({
      name: req.body.name,
      images,
      description: req.body.description || "",
      location: {
        address: req.body.address,
        area: req.body.area,
        city: req.body.city,
        pincode: req.body.pincode,
        coordinates: {
          lat: parseFloat(req.body.lat),
          lng: parseFloat(req.body.lng),
        },
      },
      rating: parseFloat(req.body.rating) || 0,
      type: req.body.type,
      category: req.body.category,
      deliveryTime: parseInt(req.body.deliveryTime),
      deliveryCharge: parseFloat(req.body.deliveryCharge),
      timing: {
        open: req.body.openTime,
        close: req.body.closeTime,
      },
      offers: req.body.offers ? req.body.offers.split(",") : [],
      isPureVeg: req.body.isPureVeg === "true",
      isOpen: req.body.isOpen === "true",
      isClose: req.body.isClose === "true",
      popularDishes: req.body.popularDishes
        ? req.body.popularDishes.split(",")
        : [],
      ratingCount: parseInt(req.body.ratingCount) || 0,
      featured: req.body.featured === "true",
      tags: req.body.tags ? req.body.tags.split(",") : [],
      items: req.body.items ? req.body.items.split(",") : [],
      createdBy: req.user.id,
      isPublic: req.body.isPublic === "true",
    });

    await restaurant.save();

    res.status(201).json({
      message: "Restaurant created successfully",
      restaurant,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

// Get by name
exports.getRestaurantByName = async (req, res) => {
  try {
    const { name } = req.params;
    const restaurant = await restaurantModel.findOne({
      name: { $regex: new RegExp("^" + name + "$", "i") },
    });

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json({
      message: "Restaurant fetched successfully",
      data: restaurant,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Owner-specific restaurants
exports.getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await restaurantModel
      .find({ createdBy: req.user.id })
      .populate("items");
    res.status(200).json(restaurants);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Public - all restaurants
exports.getAllUsersRestaurants = async (req, res) => {
  try {
    const restaurants = await restaurantModel.find().populate("items");
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};``

// Get by ID
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await restaurantModel
      .findById(req.params.id)
      .populate("items");

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json(restaurant);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update
exports.updateRestaurant = async (req, res) => {
  try {
    let updateData = { ...req.body };

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map((file) => file.path);
    }
    if (req.body.offers) updateData.offers = req.body.offers.split(",");
    if (req.body.popularDishes)
      updateData.popularDishes = req.body.popularDishes.split(",");
    if (req.body.tags) updateData.tags = req.body.tags.split(",");
    if (req.body.items) updateData.items = req.body.items.split(",");

    const restaurant = await restaurantModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json({
      message: "Restaurant updated successfully",
      restaurant,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete
exports.deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await restaurantModel.findByIdAndDelete(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json({
      message: "Restaurant deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
