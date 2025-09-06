const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

// Get Dashboard Stats
exports.getDashboardStats = async (req, res) => {
  try {
    const patientCount = await Patient.countDocuments();
    const doctorCount = await Doctor.countDocuments();
    const appointmentCount = await Appointment.countDocuments();

    const recentAppointments = await Appointment.find()
      .sort({ date: -1 })
      .limit(5)
      .populate('patient doctor');

    res.status(200).json({
      success: true,
      data: {
        patientCount,
        doctorCount,
        appointmentCount,
        recentAppointments,
      },
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get All Patients
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.status(200).json({ success: true, data: patients });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch patients' });
  }
};

// Get All Doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json({ success: true, data: doctors });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch doctors' });
  }
};

// Get All Appointments
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient doctor');
    res.status(200).json({ success: true, data: appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch appointments' });
  }
};

// Create New Appointment
exports.createAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date, reason } = req.body;

    const appointment = new Appointment({
      patient: patientId,
      doctor: doctorId,
      date,
      reason,
    });

    await appointment.save();

    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to create appointment' });
  }
};

// Delete Appointment
exports.deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    await Appointment.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Appointment deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete appointment' });
  }
};

