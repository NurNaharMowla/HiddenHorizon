const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config({ override: true });

const connectDB = require("./config/db");

const app = express();

// Connect to Database
connectDB();

// Middleware (CORS Fixed for Railway & Localhost)
app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "5mb" }));

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to HiddenHorizon Backend!");
});

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/destinations", require("./routes/destinationRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));

app.use("/api", require("./routes/extraRoutes"));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(500).json({
    message: "Server error",
  });
});

// Start server on Railway & locally
const PORT = process.env.PORT || 8000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`HiddenHorizon Server running on port ${PORT}`);
});

module.exports = app;