const mongoose = require("mongoose");

const medicalStoreSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },
    location: {
      type: String
    },
    contact_number: {
      type: String 
    },
  },
  {
    timestamps: true, 
  }
);

const MedicalStore = mongoose.model("MedicalStore", medicalStoreSchema);

module.exports = MedicalStore;