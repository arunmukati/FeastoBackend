const express = require("express");
const router = express.Router();
const upload = require("../config/CloudinaryMulter");
const {
  getProfile,
  upsertProfile,
} = require("../controllers/deliveryboyDashboardController");
const { verifyToken } = require("../middlewares/authMiddleware");

router.get("/getAllProfile",verifyToken, getProfile);
router.post("/userProfile", upload.single("image"), upsertProfile);

module.exports = router;
