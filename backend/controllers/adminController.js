// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // JWT generate function
// const generateToken = (id, role) => {
//   return jwt.sign({ id, role }, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRES_IN || "1d",
//   });
// };

// //  Register Admin
// exports.registerAdmin = async (req, res) => {
//   try {
//     const { name, email, password, phone } = req.body;

//     // check if already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Admin already exists" });
//     }

//     // hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // create admin
//     const newAdmin = new User({
//       name,
//       email,
//       phone,
//       password: hashedPassword,
//       role: "admin",
//     });

//     await newAdmin.save();

//     // generate token
//     const token = generateToken(newAdmin._id, newAdmin.role);

//     res.status(201).json({
//       message: "Admin registered successfully",
//       token,
//       admin: {
//         id: newAdmin._id,
//         name: newAdmin.name,
//         email: newAdmin.email,
//         role: newAdmin.role,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// //  Login Admin
// exports.loginAdmin = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // check user
//     const user = await User.findOne({ email, role: "admin" });
//     if (!user) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     // check password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     // generate token
//     const token = generateToken(user._id, user.role);

//     res.json({
//       message: "Login successful",
//       token,
//       admin: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // Get Admin Profile (JWT protected)
// exports.getAdminProfile = async (req, res) => {
//   try {
//     const admin = await User.findById(req.user.id).select("-password");

//     if (!admin || admin.role !== "admin") {
//       return res.status(403).json({ message: "Access denied" });
//     }

//     res.json(admin);
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };


const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// JWT generate function
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
};

// Register Admin
exports.registerAdmin = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: "req.body.role",
    });

    const token = generateToken(newAdmin._id, newAdmin.role);

    res.status(201).json({
      message: "Admin registered successfully",
      token,
      admin: {
        id: newAdmin._id,
        name: newAdmin.name,
        email: newAdmin.email,
        role: newAdmin.role,
      },
    });
  } catch (error) {
    next(error); // 👈 centralized error handler
  }
};

// Login Admin
exports.loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, role: "admin" });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      message: "Login successful",
      token,
      admin: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get Admin Profile (JWT protected)
exports.getAdminProfile = async (req, res, next) => {
  try {
    const admin = await User.findById(req.user.id).select("-password");

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(admin);
  } catch (error) {
    next(error);
  }
};
