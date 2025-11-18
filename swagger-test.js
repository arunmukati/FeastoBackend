const express = require("express");
const { specs, swaggerUi } = require("./swagger");

const app = express();
const PORT = process.env.TEST_PORT || 3001;

// Middleware
app.use(express.json());

// Swagger Documentation Route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: "Feasto API Documentation - Test",
}));

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Swagger Test Server is running",
    documentation: `http://localhost:${PORT}/api-docs`
  });
});

// Start test server
app.listen(PORT, () => {
  console.log(`\n✅ Swagger Test Server is running on port ${PORT}`);
  console.log(`📚 Documentation available at: http://localhost:${PORT}/api-docs`);
  console.log(`🏠 Home: http://localhost:${PORT}\n`);
});
