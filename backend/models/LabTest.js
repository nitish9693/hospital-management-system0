const mongoose = require("mongoose");

const labTestSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient", 
      required: true,
    },
    lab_staff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    test_name: {
      type: String,
      required: true,
    },
    result: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("LabTest", labTestSchema);
