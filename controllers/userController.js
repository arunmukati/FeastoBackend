const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Create User
exports.createUser = async (req, res) => {
  try {
    const { username, email, mobile, password, role, ref_code } = req.body;

    const newUser = new User({
      username,
      email,
      mobile,
      password,
      role,
      ref_code,
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
      status: "success",
      data: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        mobile: newUser.mobile,
        ref_code: newUser.ref_code,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to create user",
      status: "failed",
      error: err.message,
    });
  }
};

// Get All Users
exports.getallUser = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      message: "All users fetched successfully",
      status: "success",
      data: users.map((u) => ({
        id: u._id,
        username: u.username,
        email: u.email,
        role: u.role,
        mobile: u.mobile,
        ref_code: u.ref_code,
      })),
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      status: "failed",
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
      { expiresIn: "30m" }
    );
    const isProduction = true;

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction, // true in production (HTTPS), false locally
      sameSite: isProduction ? "none" : "lax", // for cross-origin (if frontend is separate)
      maxAge: 2 * 60 * 60 * 1000, // 2 hours
    });

    res.status(200).json({
      message: "User login successful",
      status: "success",
      token,
      data: {
        id: exituser._id,
        username: exituser.username,
        email: exituser.email,
        role: exituser.role,
        mobile: exituser.mobile,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      status: "failed",
      error: err.message,
    });
  }
};

// Delete User
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
        status: "failed",
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
      status: "success",
      data: {
        id: deletedUser._id,
        username: deletedUser.username,
        email: deletedUser.email,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      status: "failed",
      error: err.message,
    });
  }
};

// Update Role Only
exports.updateUserRole = async (req, res) => {
  try {
    const { username } = req.params; // take username from params
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({
        message: "Role is required",
        status: "failed",
      });
    }

    const updatedUser = await User.findOneAndUpdate(
      { username: username }, // find by username
      { role },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found with given username",
        status: "failed",
      });
    }

    res.status(200).json({
      message: "User role updated successfully",
      status: "success",
      data: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        role: updatedUser.role,
        mobile: updatedUser.mobile,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      status: "failed",
      error: err.message,
    });
  }
};
