const Profile = require("../models/Profile");
const User = require("../models/User");

// Create profile with photo
exports.profilePhoto = async (req, res) => {
  try {
    const { userId, bio, skills, experiance } = req.body;
    const profilePhoto = req.file ? req.file.filename : null;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const profile = new Profile({
      user: userId,
      bio,
      skills: skills?.split(",").map((skill) => skill.trim()),
      experiance: experiance ? JSON.parse(experiance) : [],
      profilePhoto,
    });

    const savedata = await profile.save();
    return res.status(201).json({
      message: "Profile created successfully",
      data: savedata,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

// Get profile with user info and profile photo URL
exports.getProfile = async (req, res) => {
  try {
    const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await User.findOne({ _id: userId });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const profile = await Profile.findOne({ user: userId }).populate(
      "user",
      "username mobile email role"
    );

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    //add backend url to profilePhoto if it exists
    if (profile.profilePhoto) {
      const backendUrl = process.env.BACKEND_UrL || "http://localhost:5000";
      profile.profilePhoto = `${backendUrl}/uploads/${profile.profilePhoto}`;
    }

    return res.status(200).json({
      message: "Profile retrieved successfully",
      status: "Success",
      data: profile,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
      error: err.message,
      status: "failed",
    });
  }
};
