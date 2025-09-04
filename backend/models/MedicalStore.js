const mongoose = require("mongoose");

const medicalStoreSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    location: {
      type: String,
    },
    contact_number: {
      type: String,
      match: [/^\d{10}$/, "Invalid contact number"], 
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("MedicalStore", medicalStoreSchema);
