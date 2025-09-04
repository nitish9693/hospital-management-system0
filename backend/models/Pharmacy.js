const mongoose = require("mongoose");

const pharmacySchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient", 
      required: true,
    },
    pharmacy_staff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    medicine_name: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      default: 1,
    },
    status: {
      type: String,
      enum: ["dispensed", "pending"],
      default: "pending",
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("Pharmacy", pharmacySchema);
