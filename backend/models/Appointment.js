const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: String
    },
    doctor: {
      type: String
    },
    appointment_date: {
      type: Date
    },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
    },
    notes: {
      type: String
    },
  },
  {
    timestamps: true, // createdAt & updatedAt ke liye 
  }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment;