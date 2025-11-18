const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Swagger configuration
const { specs, swaggerUi } = require("./swagger");

// Routes
const userRoute = require("./routes/userRoutes");
const dishsRoutes = require("./routes/dishesRoute");
const uploadRoute = require("./routes/upload");
const restaurantRoutes = require("./routes/restourantRoute");
const deliveyboyDashboardRoutes = require("./routes/deliveyboyDashboardRoutes");
const restrohistoryRoutes = require("./routes/restrohistoryRoutes");
const dishCollectionRoutes = require("./routes/dishCollectionRoutes")
const orderRoutes = require('./routes/orderRoutes')
const paymentRoutes = require("./routes/paymentRoutes");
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

// Connect to MongoDB
connectDB();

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
app.use("/api/payment", paymentRoutes);
app.use("/v1/api/searchitem", itemSearchRoutes );
app.use("/v1/api/cart", cartRoutes)


// Swagger Documentation Route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "Feasto API Documentation",
}));

// Default route
app.get("/", (req, res) => {
  res.send("Backend is live now ");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Swagger Documentation available at http://localhost:${PORT}/api-docs`);
});

