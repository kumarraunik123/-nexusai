
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/authorizeMiddleware");

// Admin-only test API
router.get("/dashboard", protect, authorize("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Admin Dashboard",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

module.exports = router;  
