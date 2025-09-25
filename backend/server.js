const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Config
const connectDB = require("./config/db");
const { PORT } = require("./config/env");
const logger = require("./config/logger");

// Middlewares
const { errorHandler } = require("./middlewares/errorMiddleware");

// Initialize App
const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/nurses", require("./routes/nurseRoutes"));

app.use("/api/appointments", require("./routes/appointmentRoutes"));  
app.use("/api/patients", require("./routes/patientRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/billing", require("./routes/billingRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/inventory", require("./routes/inventoryRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/medicalstore", require("./routes/medicalStoreRoutes"));
app.use("/api/medicalstore", require("./routes/medicalStoreRoutes"));
app.use("/api/pharmacy", require("./routes/pharmacyRoutes"));


// Error test route
app.get("/error-test", (req, res, next) => {
  next(new Error("🚨 Manual test error triggered!"));
});

// Default route
app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running 🚀");
});

// Error middleware
app.use(errorHandler);

// Start server
app.listen(PORT || 5000, () => {
  console.log(`🚀 Server running on port ${PORT || 5000}`);
});
