const express = require("express");
const router = express.Router();
const dishesController = require("../controllers/dishesController");
const parser = require("../config/CloudinaryMulter");


router.post(
  "/create-dish",
  parser.single("imagedish"),
  dishesController.dishes
);

router.get("/all-dishes", dishesController.getDishes);
router.delete("/delete-dish/:id", dishesController.deleteDish);
router.put(
  "/update-dish/:id",
  parser.single("imagedish"),
  dishesController.updateDish
);



module.exports = router;
