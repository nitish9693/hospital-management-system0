const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patient: {
      type: String
    },
    user_id: {
      type: String
    },
    dob: {
      type: Date
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },
    address: {
      type: String,
    },
    contact_number: {
      type: Number,
    }
  },
  {
    timestamps: true, 
  }
);

const Patient = mongoose.model("Patient", patientSchema);

module.exports = Patient;