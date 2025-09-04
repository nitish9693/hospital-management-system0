const mongoose = require("mongoose");

const labTestSchema = new mongoose.Schema(
  {
    patient: {
      type: String
    },
    lab_staff: {
      type: String
    },
    test_name: {
      type: String
    },
    result: {
      type: String
    },
    status: {
      type: String,
      enum: ["pending", "completed"]
    },
  },
  {
    timestamps: true,
  }
);

const LabTest = mongoose.model("LabTest", labTestSchema);

module.exports = LabTest;