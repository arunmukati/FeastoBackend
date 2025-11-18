const Restaurant = require("../models/restourentmodel");

// Create restaurant
exports.createRestaurant = async (req, res) => {
  try {
    let images = [];
    let popularDishes = [];

    // Handle restaurant images
    if (req.files?.images) {
      images = req.files.images.map((file) => file.path);
    }

    // Handle popular dishes
    if (req.files?.popularDishes) {
      const dishNames = req.body.popularDishesNames
        ? req.body.popularDishesNames.split(",").map((n) => n.trim())
        : [];

      popularDishes = req.files.popularDishes.map((file, index) => ({
        name: dishNames[index] || `Dish ${index + 1}`,
        image: file.path,
      }));
    }

    const restaurant = new Restaurant({
      name: req.body.name,
      images,
      description: req.body.description || "",
      location: {
        address: req.body.address,
        area: req.body.area,
        city: req.body.city,
        pincode: req.body.pincode,
        coordinates: {
          lat: req.body.lat ? parseFloat(req.body.lat) : null,
          lng: req.body.lng ? parseFloat(req.body.lng) : null,
        },
      },
      rating: req.body.rating ? parseFloat(req.body.rating) : 0,
      type: req.body.type,
      category: req.body.category,
      deliveryTime: req.body.deliveryTime ? parseInt(req.body.deliveryTime) : 0,
      deliveryCharge: req.body.deliveryCharge
        ? parseFloat(req.body.deliveryCharge)
        : 0,
      timing: {
        open: req.body.openTime,
        close: req.body.closeTime,
      },
      offers: req.body.offers
        ? req.body.offers.split(",").map((o) => o.trim())
        : [],
      isPureVeg: req.body.isPureVeg === "true",
      isOpen: req.body.isOpen === "true",
      isClose: req.body.isClose === "true",
      popularDishes,
      ratingCount: req.body.ratingCount ? parseInt(req.body.ratingCount) : 0,
      featured: req.body.featured === "true",
      tags: req.body.tags ? req.body.tags.split(",").map((t) => t.trim()) : [],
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
    console.error("Error creating restaurant:", err);
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

// Get by name
exports.getRestaurantByName = async (req, res) => {
  try {
    const { name } = req.params;
    const restaurant = await Restaurant.findOne({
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
    const restaurants = await Restaurant.find({
      createdBy: req.user.id,
    }).populate("items");
    res.status(200).json(restaurants);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Public - all restaurants
exports.getAllUsersRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find().populate("items");
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get by ID
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).populate(
      "items"
    );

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
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant)
      return res.status(404).json({ message: "Restaurant not found" });

    // Images
    if (req.files?.length > 0) restaurant.images = req.files.map((f) => f.path);

    // Fields
    restaurant.name = req.body.name || restaurant.name;
    restaurant.description = req.body.description || restaurant.description;
    restaurant.rating = req.body.rating
      ? parseFloat(req.body.rating)
      : restaurant.rating;
    restaurant.type = req.body.type || restaurant.type;
    restaurant.category = req.body.category || restaurant.category;
    restaurant.deliveryTime = req.body.deliveryTime
      ? parseInt(req.body.deliveryTime)
      : restaurant.deliveryTime;
    restaurant.deliveryCharge = req.body.deliveryCharge
      ? parseFloat(req.body.deliveryCharge)
      : restaurant.deliveryCharge;

    // Location
    restaurant.location.address =
      req.body.address || restaurant.location.address;
    restaurant.location.area = req.body.area || restaurant.location.area;
    restaurant.location.city = req.body.city || restaurant.location.city;
    restaurant.location.pincode =
      req.body.pincode || restaurant.location.pincode;
    restaurant.location.coordinates.lat = req.body.lat
      ? parseFloat(req.body.lat)
      : restaurant.location.coordinates.lat;
    restaurant.location.coordinates.lng = req.body.lng
      ? parseFloat(req.body.lng)
      : restaurant.location.coordinates.lng;

    // Timing
    restaurant.timing.open = req.body.openTime || restaurant.timing.open;
    restaurant.timing.close = req.body.closeTime || restaurant.timing.close;

    // Arrays
    if (req.body.offers) restaurant.offers = req.body.offers.split(",");
    if (req.body.popularDishes)
      restaurant.popularDishes = req.body.popularDishes.split(",");
    if (req.body.tags) restaurant.tags = req.body.tags.split(",");
    if (req.body.items) restaurant.items = req.body.items.split(",");

    // Booleans
    if (req.body.isPureVeg !== undefined)
      restaurant.isPureVeg = req.body.isPureVeg === "true";
    if (req.body.isOpen !== undefined)
      restaurant.isOpen = req.body.isOpen === "true";
    if (req.body.isClose !== undefined)
      restaurant.isClose = req.body.isClose === "true";
    if (req.body.featured !== undefined)
      restaurant.featured = req.body.featured === "true";
    if (req.body.isPublic !== undefined)
      restaurant.isPublic = req.body.isPublic === "true";

    // Other
    restaurant.ratingCount = req.body.ratingCount
      ? parseInt(req.body.ratingCount)
      : restaurant.ratingCount;

    await restaurant.save();

    res
      .status(200)
      .json({ message: "Restaurant updated successfully", restaurant });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete
exports.deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);

    if (!restaurant)
      return res.status(404).json({ message: "Restaurant not found" });

    res.status(200).json({ message: "Restaurant deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
