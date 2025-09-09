const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); 
require("dotenv").config(); // to load .env variables
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');
const connectDB = require("./config/db"); // to connect to MongoDB
const { PORT } = require('./config/env');
const logger = require('./config/logger');

// Connect to MongoDB
connectDB();


// Initialize app
const app = express();
// const PORT = process.env.PORT || 5000;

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


// Create a patient
app.post('/patients', async (req, res) => {
  const patient = new Patient(req.body);
  await patient.save();
  res.send(patient);
});

// Get all patients
app.get('/patients', async (req, res) => {
  const patients = await Patient.find();
  res.send(patients);
});

// Create a doctor
app.post('/doctors', async (req, res) => {
  const doctor = new Doctor(req.body);
  await doctor.save();
  res.send(doctor);
});

// Get all doctors
app.get('/doctors', async (req, res) => {
  const doctors = await Doctor.find();
  res.send(doctors);
});

// Book an appointment
app.post('/appointments', async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.send(appointment);
});

// Get all appointments with patient & doctor details
app.get('/appointments', async (req, res) => {
  const appointments = await Appointment.find()
    .populate('patientId')
    .populate('doctorId');
  res.send(appointments);
});
