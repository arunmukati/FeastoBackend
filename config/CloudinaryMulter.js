const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cludinary");

let storage;

try {
  storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: "FeastoUploads",
      allowed_formats: ["jpg", "jpeg", "png"],
    },
  });
} catch (error) {
  console.error("CloudinaryStorage setup failed:", error);
}

const parser = multer({ storage });

module.exports = parser;
