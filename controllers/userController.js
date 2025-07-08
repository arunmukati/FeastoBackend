const User = require("../models/User");
const jwt = require("jsonwebtoken")

// for createUser
exports.createUser = async (req, res) => {
  try {
    const { username, email, mobile, password, role, ref_code } =
      req.body;

    const newUser = new User({
      username,
      email,
      mobile,
      password,
      role,
      ref_code
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
      success: true,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to create user",
      error: err.message,
    });
  }
};

// for get all user

exports.getallUser = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      message: "alluser get successfully",
      status: "succes",
    });
  } catch (err) {
    res.status(500).json({
      message: "server error",
      error: err.message,
    });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        status: "failed",
      });
    }


    const exituser = await User.findOne({ email });
    if (!exituser) {
      return res.status(404).json({
        message: "User not found",
        status: "failed",
      });
    }

    if (exituser.password !== password) {
      return res.status(401).json({
        message: "Invalid password",
        status: "failed",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: exituser._id,
        email: exituser.email,
        role: exituser.role,
      },
      process.env.SECRET_KEY,
      { expiresIn: "2h" }
    );

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "strict",
      maxAge: 2 * 60 * 60 * 1000, 
    });

    // Send success response
    res.status(200).json({
      message: "User login successful",
      status: "success",
      token,
      data: {
        username: exituser.username,
        email: exituser.email,
        role: exituser.role,
        mobile: exituser.mobile,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};
