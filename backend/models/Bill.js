const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient", 
      required: true,
    },
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment", 
      default: null, 
    },
    total_amount: {
      type: Number,
      required: true,
    },
    paid_status: {
      type: String,
      enum: ["paid", "unpaid", "partial"],
      default: "unpaid",
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("Bill", billSchema);