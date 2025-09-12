const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema(
  {
    patient: { type: String },
    appointment: { type: String },
    total_amount: { type: Number },
    paid_status: {
      type: String,
      enum: ["paid", "unpaid", "partial"],
      default: "unpaid"
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Billing", billingSchema);
