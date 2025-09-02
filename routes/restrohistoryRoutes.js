const express = require("express");
const {
  createHistory,
  getAllHistories,
  getHistoryById,
  deleteHistory,
} = require("../controllers/restrohistoryController");

const router = express.Router();

router.post("/create-history", createHistory);
router.get("/get-history", getAllHistories);
router.get("/historybyId/:id", getHistoryById);
router.delete("/delete-history/:id", deleteHistory);

module.exports = router;
