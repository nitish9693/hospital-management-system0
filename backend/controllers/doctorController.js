// const Doctor = require('./models/doctor');

// // Create a new doctor
// exports.createDoctor = async (req, res) => {
//     try {
//         const doctor = new Doctor(req.body);
//         await doctor.save();
//         res.status(201).json(doctor);
//     } catch (err) {
//         res.status(400).json({ error: err.message });
//     }
// };

// // Get all doctors
// exports.getAllDoctors = async (req, res) => {
//     try {
//         const doctors = await Doctor.find();
//         res.json(doctors);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Get a doctor by ID
// exports.getDoctorById = async (req, res) => {
//     try {
//         const doctor = await Doctor.findById(req.params.id);
//         if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
//         res.json(doctor);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Update doctor
// exports.updateDoctor = async (req, res) => {
//     try {
//         const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         res.json(doctor);
//     } catch (err) {
//         res.status(400).json({ error: err.message });
//     }
// };

// // Delete doctor
// exports.deleteDoctor = async (req, res) => {
//     try {
//         await Doctor.findByIdAndDelete(req.params.id);
//         res.json({ message: 'Doctor deleted' });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

const Doctor = require("../models/Doctor");

// Create doctor
exports.createDoctor = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json(doctor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get doctor by ID
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update doctor
exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(doctor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete doctor
exports.deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
