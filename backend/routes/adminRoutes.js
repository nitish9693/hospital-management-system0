const express = require("express");
const { registerAdmin, loginAdmin, getAdminProfile } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", protect, adminOnly, registerAdmin); // only admin can register new admin
router.post("/login", loginAdmin);
router.get("/profile", protect, adminOnly, getAdminProfile);

module.exports = router;



