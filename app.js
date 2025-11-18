const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Swagger configuration
let specs, swaggerUi;
try {
  const swagger = require("./swagger");
  specs = swagger.specs;
  swaggerUi = swagger.swaggerUi;
} catch (err) {
  console.warn("Warning: Swagger configuration not loaded:", err.message);
}

// Routes
const userRoute = require("./routes/userRoutes");
const dishsRoutes = require("./routes/dishesRoute");
const uploadRoute = require("./routes/upload");
const restaurantRoutes = require("./routes/restourantRoute");
const deliveyboyDashboardRoutes = require("./routes/deliveyboyDashboardRoutes");
const restrohistoryRoutes = require("./routes/restrohistoryRoutes");
const dishCollectionRoutes = require("./routes/dishCollectionRoutes")
const orderRoutes = require('./routes/orderRoutes')
// const paymentRoutes = require("./routes/paymentRoutes");

const itemSearchRoutes = require('./routes/itemSearchdishroutes')
const cartRoutes = require('./routes/cartRoutes')
// import It
// Database connection
const connectDB = require("./config/db");
const itemSearchdishModel = require("./models/itemSearchdishModel");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB with error handling
try {
  connectDB().catch(err => {
    console.error("MongoDB connection failed:", err.message);
    console.log("Server will continue running without database connection");
  });
} catch (err) {
  console.error("MongoDB connection error:", err.message);
  console.log("Server will continue running without database connection");
}

// Middleware



app.use(cookieParser());
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data
app.use(
  cors({
    origin: [process.env.FRONT_END_URL], // replace with your frontend domain
    methods: ["GET", "POST", "PUT", "DELETE","PATCH"],
    credentials: true,
  })
);
// API Routes
app.use("/v1/api/upload", uploadRoute);
app.use("/v1/api/user", userRoute);
app.use("/v1/api/dish", dishsRoutes);
app.use("/api/v1/restro", restaurantRoutes);
app.use("/v1/api/deliveryboy", deliveyboyDashboardRoutes);
app.use('/v1/api/restrohistory', restrohistoryRoutes);
app.use("/v1/api/items",dishCollectionRoutes);
app.use("/v1/api/orders", orderRoutes)
// app.use("/api/payment", paymentRoutes);
app.use("/v1/api/searchitem", itemSearchRoutes );
app.use("/v1/api/cart", cartRoutes)


// Swagger Documentation Route - only if loaded successfully
if (specs && swaggerUi) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "Feasto API Documentation",
  }));
} else {
  console.warn("Swagger documentation is disabled - check swagger.js configuration");
}

// Default route
app.get("/", (req, res) => {
  res.send("Backend is live now ");
});

// 404 Handler - Route not found
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl
  });
});

// Global Error Handler - Catch all errors
app.use((err, req, res, next) => {
  console.error("Error occurred:", err.message);
  console.error("Stack trace:", err.stack);
  
  // Default error status and message
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  
  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
});

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION! 💥 Application will continue running...");
  console.error("Error:", err.name, err.message);
  console.error("Stack:", err.stack);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION! 💥 Application will continue running...");
  console.error("Error:", err);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Swagger Documentation available at http://localhost:${PORT}/api-docs`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please use a different port.`);
  } else {
    console.error("Server error:", err);
  }
});

