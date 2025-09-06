const express = require("express");
const router = express.Router();
const parser = require("../config/CloudinaryMulter"); // multer parser
const createrestourent = require("../controllers/restourantController");
const { verifyToken, checkRole } = require("../middlewares/authMiddleware.js");
  
router.post(
  "/create-restaurant",
  verifyToken,
  checkRole(["owner"]),
  parser.array("images", 5),
  createrestourent.createrestourent
);
router.get("/byname/:name", createrestourent.getRestaurantByName);

router.get("/allrestro", createrestourent.getAllRestaurants);
router.get("/:id", createrestourent.getRestaurantById);
router.put("/update/:id", createrestourent.updateRestaurant);
router.delete("/delete/:id", createrestourent.deleteRestaurant);

module.exports = router;
