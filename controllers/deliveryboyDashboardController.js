const Profile = require("../models/deliveryboyDashboard");
const cloudinary = require("../config/cludinary");

// Get Profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne();
    res.json({ profile });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching profile", error: err.message });
  }
};

// Create or Update Profile (without stream, without fs.unlinkSync)
exports.upsertProfile = async (req, res) => {
  try {
    const { name, phone, email, zone } = req.body;

    let imageUrl = "";

    // Upload image if available
    if (req.file && req.file.path) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "delivery_profiles",
      });

      imageUrl = result.secure_url;
    }

    // Update or create profile
    const updatedProfile = await Profile.findOneAndUpdate(
      {},
      {
        name,
        phone,
        email,
        zone,
        ...(imageUrl && { imageUrl }),
      },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: "Profile created/updated successfully",
      profile: updatedProfile,
    });
  } catch (err) {
    res.status(500).json({
      message: "Profile update failed",
      error: err.message,
    });
  }
};
