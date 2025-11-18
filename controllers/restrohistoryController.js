const RestroHistory = require("../models/restroHistoryModel");
const restaurantModel = require("../models/restourentmodel");

// Helper to safely handle arrays
const toArray = (field) => {
  if (!field) return [];
  return Array.isArray(field) ? field : field.split(",");
};

// Create History for a specific Restaurant
const createHistory = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    // check restaurant exists
    const restaurant = await restaurantModel.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    // Extract uploaded file URLs
    const foodImages = req.files?.foodImages?.map((file) => file.path) || [];
    const menuImages = req.files?.menuImages?.map((file) => file.path) || [];

    // Create history entry
    const history = new RestroHistory({
      restaurant: restaurant._id,
      name: restaurant.name,
      location: restaurant.location?.address || req.body.location,
      rating: restaurant.rating || 0,
      costForTwo: req.body.costForTwo,
      cuisines: toArray(req.body.cuisines),
      timing: req.body.timing,
      offers: toArray(req.body.offers),
      foodImages,
      menuImages,
      facilities: toArray(req.body.facilities),
      historyText: req.body.historyText || "",
    });

    await history.save();

    res.status(201).json({
      message: "History created successfully",
      history,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// (Other functions remain unchanged)
const getAllHistories = async (req, res) => {
  try {
    const histories = await RestroHistory.find().populate(
      "restaurant",
      "name category location"
    );
    res.status(200).json(histories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// Get the latest history for a specific restaurant
const getHistoriesByRestaurantId = async (req, res) => {
  try {
    const { restaurantId } = req.params; // params instead of query

    const histories = await RestroHistory.find({ restaurant: restaurantId })
      .sort({ createdAt: -1 })
      .populate("restaurant", "name category location");

    if (!histories.length) {
      return res
        .status(404)
        .json({ message: "No history found for this restaurant" });
    }

    res.status(200).json(histories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// const getHistoryById = async (req, res) => {
//   try {
//     const history = await RestroHistory.findById(req.params.id).populate(
//       "restaurant",
//       "name category"
//     );
//     if (!history) return res.status(404).json({ message: "History not found" });
//     res.status(200).json(history);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

const deleteHistory = async (req, res) => {
  try {
    const history = await RestroHistory.findByIdAndDelete(req.params.id);
    if (!history) return res.status(404).json({ message: "History not found" });
    res.status(200).json({ message: "History deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createHistory,
  getAllHistories,
  getHistoriesByRestaurantId,
  // getHistoryById,
  deleteHistory,
};
