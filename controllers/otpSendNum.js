const otpNumService = require("../Services/otpNumService");
const otpmobilemodel = require("../models/otpNumModel");
const User = require("../models/User");
const otpNumModel = require("../models/otpNumModel");

exports.sendNumOtp = async (req, res) => {
  try {
    const { phonenumber } = req.body;
    if (!phonenumber) {
      return res.json({
        message: "mobile number are required",
      });
    }
    const { sid, otp } = await otpNumService.sendotp(phonenumber);

    //save db
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    const saveotp = new otpNumModel({
      mobile: phonenumber.toString(),
      otp: otp.toString(),
      expiresAt,
    });
    await saveotp.save();

    return res.status(200).json({
      message: "OTP sent successfully",
      sid,
      otp,
    });
  } catch (err) {
    res.json({
      message: "server error",
      error: err.message,
    });
  }
};

//verify moblie otp  controller...
exports.mobileverify = async (req, res) => {
  try {
    const { phonenumber, otp } = req.body;

    if (!phonenumber || !otp) {
      return res.status(400).json({
        message: "phonenumber and otp are required",
      });
    }

    //check ==> otp or number hai ya nhi
    const otpRecored = await otpNumModel.findOne({
      mobile: phonenumber.toString(),
      otp: otp.toString(),
    });

    if (!otpRecored) {
      return res.json({ message: "Invalid Otp" });
    }

    //check expiry time
    if (otpRecored.expiresAt < new Date()) {
      return res.status(400).json({
        message: "otp is expired",
      });
    }

    //delete otp after use
    await otpNumModel.deleteOne({ _id: otpRecored._id });

    return res.status(200).json({
      message: "Mobile otp verified successfully",
      status: "success",
    });
  } catch (err) {
    return res.status(500).json({
      message: "server error",
      error: err.message,
    });
  }
};
