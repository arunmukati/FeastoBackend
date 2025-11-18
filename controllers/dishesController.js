const dishesModel = require("../models/dishesModel");

exports.dishes = async (req, res) => {
  try {
    const { dishName } = req.body;
    const imagedish = req.file?.path;

    const newDish = new dishesModel({ dishName, imagedish });
    await newDish.save();

    res.status(201).json({
      status: "success",
      message: "Dish created successfully",
      data: newDish,
    });
  } catch (err) {
    console.error("Create Dish Error:", err);
    res.status(500).json({
      status: "error",
      message: "Failed to create dish",
    });
  }
};

// all dishes get
exports.getDishes = async (req, res) => {
  try {
    const dishes = await dishesModel.find();
    res.status(200).json({
      status: "success",
      message: "All dishes fetched successfully",
      data: dishes,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: "Server error",
      error: err.message,
    });
  }
};

// delete dish
exports.deleteDish = async (req, res) => {
  try {
    const deletedDish = await dishesModel.findByIdAndDelete(req.params.id);

    if (!deletedDish) {
      return res
        .status(404)
        .json({ status: "error", message: "Dish not found" });
    }

    res.status(200).json({
      status: "success",
      message: "Dish deleted successfully",
      data: deletedDish,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Failed to delete dish",
      error: err.message,
    });
  }
};


// update dish
exports.updateDish = async (req, res) => {
  try {
    const { dishName } = req.body;
    const imagedish = req.file?.path;

    const updateData = {};
    if (dishName) updateData.dishName = dishName;
    if (imagedish) updateData.imagedish = imagedish;

    const updatedDish = await dishesModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedDish) {
      return res
        .status(404)
        .json({ status: "error", message: "Dish not found" });
    }

    res.status(200).json({
      status: "success",
      message: "Dish updated successfully",
      data: updatedDish,
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Failed to update dish",
      error: err.message,
    });
  }
};
