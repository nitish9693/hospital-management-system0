const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    doctor: {
      type: String
    },
    specialization: {
      type: String
    },
    contact_number: {
      type: String,
    },
  },
  {
    timestamps: true, 
  }
);

const Doctor = mongoose.model("Doctor", doctorSchema);

module.exports = Doctor;