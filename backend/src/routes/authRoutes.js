
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

//const protect = require("../middleware/authMiddleware"); 

const { protect } = require("../middleware/authMiddleware");

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected Profile API
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    user: req.user,
  });
});

module.exports = router;   

