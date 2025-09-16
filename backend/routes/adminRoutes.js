

const express = require("express");
const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  updateAdmin,
  deleteAdmin,
} = require("../controllers/adminController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/profile", protect, adminOnly, getAdminProfile);
router.put("/update", protect, adminOnly, updateAdmin);
router.delete("/delete/:id", protect, adminOnly, deleteAdmin);

module.exports = router;
