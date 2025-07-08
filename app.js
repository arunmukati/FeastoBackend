const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const userRoute = require("./routes/userRoutes");
const connectDB = require("./config/db");

dotenv.config(); // Load env variables

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to DB
connectDB();

// Middleware
app.use(
  cors({
    origin: process.env.FRONT_END_URL, // 🔁 Replace with your frontend URL
    credentials: true, // Allow cookies to be sent
  })
);
app.use(cookieParser());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/v1/api/user", userRoute);

// Default route
app.use("/", (req, res) => {
  res.send("Backend is live now");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
