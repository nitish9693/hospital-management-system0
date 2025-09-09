
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // load .env variables

// Models
const Patient = require("./models/Patient");
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

// Config
const connectDB = require("./config/db"); // to connect to MongoDB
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


// Error test route
app.get("/error-test", (req, res, next) => {
  next(new Error("🚨 Manual test error triggered!"));
});

// Default route
app.get("/", (req, res) => {
  res.send("Hospital Management System Backend Running 🚀");
});

// ========== Patients ==========
app.post("/patients", async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/patients", async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ========== Doctors ==========
app.post("/doctors", async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json(doctor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/doctors", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ========== Appointments ==========
app.post("/appointments", async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId")
      .populate("doctorId");
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Error middleware
app.use(errorHandler);

// Start server
app.listen(PORT || 5000, () => {
  console.log(`🚀 Server running on port ${PORT || 5000}`);
});
