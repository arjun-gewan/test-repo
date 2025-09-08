const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

const app = express();

// 🔹 Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON requests
// app.use(morgan("combined")); // Logging

// 🔹 Test Routes
app.get("/api", (req, res) => {
  let a = [[[[[[[1]]], 3], 5], 66]];
  res.json({
    success: true,
    message: "Welcome to API 🚀",
    data: a.flat(Infinity),
  });
});

app.post("/api/echo", (req, res) => {
  res.json({ success: true, data: req.body });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    uptimeInMins: Math.floor(process.uptime() / 60),
  });
});

// 🔹 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// 🔹 Global Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    url: req.originalUrl, // include API URL
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }), // show stack only in dev
  });
});

// 🔹 Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
