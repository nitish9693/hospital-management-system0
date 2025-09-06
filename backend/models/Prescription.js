const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema(
  {
    appointment: {
      type: String
    },
    doctor: {
      type: String
    },
    patient: {
      type: String
    },
    prescription_text: {
      type: String
    }
  },
  {
    timestamps: true,
  }
);

const Prescription = mongoose.model("Prescription", prescriptionSchema);

module.exports = Prescription;