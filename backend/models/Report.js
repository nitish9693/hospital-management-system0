const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    patient_id: {
      type: String,
    },
    report_name: {
      type: String
    },
    report_file: {
      type: String
    },
    uploaded_by: {
      type: String
    }
  },
  {
    timestamps: true, 
  }
);

const Report= mongoose.model("Report", reportSchema);

module.exports = Report;