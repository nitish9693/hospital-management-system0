const express = require("express");
const { registerAdmin, loginAdmin, getAdminProfile } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");


const router = express.Router();

// Public Routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

// Protected Routes (JWT required)
router.get("/profile", protect, adminOnly, getAdminProfile);

module.exports = router;
