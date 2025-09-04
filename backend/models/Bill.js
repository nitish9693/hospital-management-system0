const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
  {
    patient: {
      type: String
    },
    appointment: {
      type: String
    },
    total_amount: {
      type: Number
    },
    paid_status: {
      type: String,
      enum: ["paid", "unpaid", "partial"]
    },
  },
  {
    timestamps: true, 
  }
);

const Bills = mongoose.model("Bill", billSchema);

module.exports = Bills;