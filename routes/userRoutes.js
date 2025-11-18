const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const emailOtpController = require("../controllers/emailOtpController")
const otpSendNum = require("../controllers/otpSendNum");
const { verifyToken, checkRole } = require("../middlewares/authMiddleware");


router.post("/userCreate", userController.createUser);
router.get("/getalluser", verifyToken, checkRole(["admin","owner"]), userController.getallUser)
router.delete(
  "/delete-user/:id",
  verifyToken,
  checkRole(["admin", "owner"]),
  userController.deleteUser
);

router.patch(
  "/role-change/:username/role",
  verifyToken,
  checkRole(["admin", "owner"]),
  userController.updateUserRole
);

//login
router.post("/login", userController.login)

//otp sendgrid email
// router.post("/sendemail", emailOtpController.sendEmail)

//otp twilio number
router.post("/sendotp", otpSendNum.sendNumOtp)

//email verification
router.post("/email-verify-mobile",emailOtpController.verfyEmail)


//number otp
router.post("/verify-otp-number",otpSendNum.mobileverify)
module.exports = router;
