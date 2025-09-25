const mongoose = require("mongoose");

const nurseSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true
    },
    department: {
      type: String,
      required: true
    },
    contact_number: {
      type: Number,
      required: true
    },
    shift: {
      type: String,
      enum: ["Morning", "Evening", "Night"], // 👈 shift added
      required: true
    }
  },
  {
    timestamps: true,
  }
);

const Nurse = mongoose.model("Nurse", nurseSchema);

module.exports = Nurse;
