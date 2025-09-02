import RestroHistory from "../models/restroHistoryModel.js";

// CREATE a new restaurant history
export const createHistory = async (req, res) => {
  try {
    const { name, location } = req.body;

    if (!name || !location) {
      return res.status(400).json({ message: "Name and Location are required" });
    }

    const newHistory = new RestroHistory(req.body);
    await newHistory.save();

    res.status(201).json(newHistory);
  } catch (error) {
    res.status(500).json({ 
      message: error.message 
    });
  }
};

// get all histories
export const getAllHistories = async (req, res) => {
  try {
    const histories = await RestroHistory.find();
    res.status(200).json(histories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get single history by ID
export const getHistoryById = async (req, res) => {
  try {
    const history = await RestroHistory.findById(req.params.id);
    if (!history) return res.status(404).json({ message: "History not found" });
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// delete history by ID
export const deleteHistory = async (req, res) => {
  try {
    const history = await RestroHistory.findByIdAndDelete(req.params.id);
    if (!history) return res.status(404).json({ message: "History not found" });

    res.status(200).json({ message: "History deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
