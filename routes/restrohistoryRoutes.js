const express = require("express");
const router = express.Router();
const parser = require("../config/CloudinaryMulter"); // multer parser
const restroHistoryController = require("../controllers/restrohistoryController");
const { verifyToken, checkRole } = require("../middlewares/authMiddleware.js");

// Create history for a specific restaurant with multiple images
router.post(
  "/create-restro-history/:restaurantId",
  verifyToken,
  checkRole(["owner"]), // only owner can create history
  parser.fields([
    { name: "foodImages", maxCount: 10 },
    { name: "menuImages", maxCount: 10 },
  ]),
  restroHistoryController.createHistory
);

router.get(
  "/all-get-history/:restaurantId",
  restroHistoryController.getHistoriesByRestaurantId
);



// Get histories of a specific restaurant
// router.get(
//   "/restaurant/:restaurantId",
//   restroHistoryController.getHistoriesByRestaurantId
// );

// Get single history by historyId

// router.get(
//   "/single-restro-history/:id",
//   restroHistoryController.getHistoryById
// );



// Delete history by historyId
router.delete(
  "/delete-history/:id",
  verifyToken,
  checkRole(["owner"]),
  restroHistoryController.deleteHistory
);

module.exports = router;
