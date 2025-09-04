const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient", 
      required: true,
    },
    report_name: {
      type: String,
      required: true,
      trim: true,
    },
    report_file: {
      type: String, 
      trim: true,
    },
    uploaded_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("Report", reportSchema);