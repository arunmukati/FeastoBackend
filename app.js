const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Routes
const userRoute = require("./routes/userRoutes");
const dishsRoutes = require("./routes/dishesRoute");
const uploadRoute = require("./routes/upload");
const restaurantRoute = require("./routes/restourantRoute");
const deliveyboyDashboardRoutes = require("./routes/deliveyboyDashboardRoutes");
const restrohistoryRoutes = require("./routes/restrohistoryRoutes");
// Database connection
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
// app.use(
//   cors({
//     origin: process.env.FRONT_END_URL || "*", // Allow frontend URL or all
//     credentials: true, // Allow cookies
//   })
// );

app.use(
  cors({
    origin: [process.env.FRONT_END_URL], // replace with your frontend domain
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data

// API Routes
app.use("/v1/api/upload", uploadRoute);
app.use("/v1/api/user", userRoute);
app.use("/v1/api/dish", dishsRoutes);
app.use("/v1/api/restro", restaurantRoute);
app.use("/v1/api/deliveryboy", deliveyboyDashboardRoutes);
app.use('/v1/api/restrohistory', restrohistoryRoutes)

// Default route
app.get("/", (req, res) => {
  res.send("Backend is live now ");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
