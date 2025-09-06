const mongoose = require("mongoose");

const nurseSchema = new mongoose.Schema(
  {
    user: {
      type: String
    },
    department: {
      type: String
    },
    contact_number: {
      type: String,
    }
  },
  {
    timestamps: true, 
  }
);
const Nurse = mongoose.model("Nurse", nurseSchema);

module.exports = Nurse;