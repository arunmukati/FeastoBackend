const Profile = require("../models/Profile");

exports.createProfile = async (req, res) => {
  try {
    const { userId, bio, skills, experiance } = req.body;
    const profilePhoto = req.file ? req.file.filename : null;

    if (!userId) {
      return res.status(400).json({
        message: "user id required",
      });
    }

    //validate and parse experiance
    let parsedExperiace = [];
    try {
      parsedExperiace = experiance ? JSON.parse(experiance) : [];
    } catch (err) {
      return res.status(400).json({
        message: "invalid experisance formet",
        error: message.err,
      });
    }

    const profile = new Profile({
      user: userId,
      bio,
      experiance: parsedExperiace,
      skills: skills?.split(",").map((skill) => skill.trim()),
      profilePhoto,
    });
    await profile.save();
    res.status(201).json({
      message: "profile create successfully",
      profile,
    });
  } catch (err) {
    res.json({
      message: "Server error",
      error: message.err,
    });
  }
};
