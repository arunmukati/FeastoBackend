const express = require("express");
const dotenv = require("dotenv")
const cookie  = require("cookie-parser")
const userRoute = require('./routes/userRoutes')


const app = express();
const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");


app.use(express.json());
app.use("/uploads", express.static("uploads"));
connectDB();


app.use("/v1/api/user", userRoute);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

