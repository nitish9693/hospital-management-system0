const mongoose = require("mongoose");

const pharmacySchema = new mongoose.Schema(
  {
    patient: {
      type: String
    },
    pharmacy_staff: {
      type: String
    },
    medicine_name: {
      type: String
    },
    quantity: {
      type: Number
    },
    status: {
      type: String,
      enum: ["dispensed", "pending"]
    }
  },
  {
    timestamps: true, 
  }
);

const Pharmacy = mongoose.model("Pharmacy", pharmacySchema);

module.exports = Pharmacy;