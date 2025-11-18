// const emailService = require("../Services/emailService")
const otpModel = require("../models/OtpModel")
const User  = require("../models/User")


// exports.sendEmail = async (req, res) => {
//   try {
//     const { useremail } = req.body;

//     //find user in usermodel
//     const user = await User.findOne({ email: useremail });
//     if (!user) {
//       return res.status(404).json({
//         message: "user not found or email not found",
//       });
//     }

//     if (!useremail) {
//       return res.status(400).json({
//         message: "Email are required",
//       });
//     }

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();
//     const subject = "OTP Verification";
//     const text = `Your OTP is: ${otp}`;

//     await emailService.sendEmail({
//       to: useremail,
//       subject,
//       text,
//     });
//     //save email otp database
//     const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
//     const saveotp = new otpModel({
//       email: useremail,
//       otp: otp.toString(),
//       expiresAt,
//     });
//     await saveotp.save();

//     return res.status(200).json({ message: "Email sent successfully" });
//   } catch (err) {
//     res.status(500).json({
//       message: "Internal server error",
//       error: err.message,
//     });
//   }
// };

//for verify email
exports.verfyEmail = async (req, res) => {
  try {
    const { useremail, otp } = req.body;

    if (!useremail || !otp) {
      return res.status(400).json({
        message: "Email or OTP is required",
      });
    }
    //find user useremail, otp
    const user = await User.findOne({ email: useremail });
    if (!user) {
      return res.status(404).json({
        message: "user or email are not found",
      });
    }

    const otpRecored = await otpModel.findOne({
      email: useremail,
      otp: otp.toString(),
    });

    if (!otpRecored) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    //Check it is expired
    if (otpRecored.expiresAt < new Date()) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    // Delete OTP after verification
    await otpModel.deleteOne({ _id: otpRecored._id });

    //verify ho gya to update kr do is_veridfied ==> true
    (user.is_emailVerified = true), await user.save();

    return res.status(200).json({
      message: "Email verified successfully",
      status: "success",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};
  
