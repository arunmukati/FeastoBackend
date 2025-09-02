const restaurantModel = require("../models/restourentmodel");

exports.createrestourent = async (req, res) => {
  try {
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map((file) => file.path);
    }

    const restaurant = new restaurantModel({
      name: req.body.name,
      images: images,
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

// all restaurants get
exports.getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await restaurantModel.find(); 
    res.status(200).json({
      message: "All restaurants fetched successfully",
      data: restaurants,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch restaurants",
      error: error.message,
    });
  }
};

// get by id
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await restaurantModel.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Not found" });
    res.status(200).json(restaurant);
  } catch (err) {
    res.status(500).json({ message: "Error fetching", error: err.message });
  }
};

// update
exports.updateRestaurant = async (req, res) => {
  try {
    const updated = await restaurantModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res
      .status(200)
      .json({ message: "Restaurant updated", restaurant: updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating", error: err.message });
  }
};

// for delete
exports.deleteRestaurant = async (req, res) => {
  try {
    const deleted = await restaurantModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Restaurant deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting", error: err.message });
  }
};
