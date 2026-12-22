
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// ==========================================
// ENVIRONMENT CONFIGURATION
// ==========================================
dotenv.config();

// ==========================================
// IMPORTS
// ==========================================
const connectDB = require("./src/config/database");
const authRoutes = require("./src/routes/authRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

const {
  notFound,
  errorHandler,
} = require("./src/middleware/errorMiddleware");

// ==========================================
// EXPRESS APPLICATION
// ==========================================
const app = express();

// ==========================================
// GLOBAL MIDDLEWARE
// ==========================================
app.use(cors());
app.use(express.json());

// ==========================================
// HEALTH CHECK
// ==========================================
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NexusAI backend is running",
  });
});

// ==========================================
// API ROUTES
// ==========================================
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// ==========================================
// ERROR HANDLING
// ==========================================
app.use(notFound);
app.use(errorHandler);

// ==========================================
// SERVER CONFIGURATION
// ==========================================
const PORT = process.env.PORT || 5000;

// ==========================================
// SERVER STARTUP
// ==========================================
const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`NexusAI server running on port ${PORT}`);
    });

    // ==========================================
    // GRACEFUL SHUTDOWN
    // ==========================================
    let isShuttingDown = false;

    const shutdown = (signal) => {
      if (isShuttingDown) return;

      isShuttingDown = true;

      console.log(`${signal} received. Shutting down server...`);

      server.close(async () => {
        try {
          const mongoose = require("mongoose");

          await mongoose.connection.close();

          console.log("Server and MongoDB connection closed.");

          process.exit(0);
        } catch (error) {
          console.error("Shutdown error:", error.message);
          process.exit(1);
        }
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

// ==========================================
// START APPLICATION
// ==========================================
startServer();

module.exports = app;   

