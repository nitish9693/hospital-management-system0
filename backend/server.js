// Import required modules
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); 
require("dotenv").config(); // to load .env variables
const connectDB = require("./config/db"); // to connect to MongoDB

// Connect to MongoDB
connectDB();


// Initialize app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
// app.use("/api/admin", require("./routes/adminRoutes"));

// Default route
app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


