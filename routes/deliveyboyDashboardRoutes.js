const express = require("express");
const router = express.Router();
const upload = require("../config/CloudinaryMulter");
const {
  getProfile,
  upsertProfile,
} = require("../controllers/deliveryboyDashboardController");

router.get("/getAllProfile", getProfile);
router.post("/userProfile", upload.single("image"), upsertProfile);

module.exports = router;
