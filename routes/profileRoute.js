const express = require("express")
const router = express.Router();
const upload = require("../Config.js/upload")
const profileController = require("../controllers/peofileController")

router.post("/CreateprofilePhoto", upload.single("profilePhoto"), profileController.createProfile)
module.exports = router;
