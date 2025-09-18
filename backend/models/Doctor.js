const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    doctor: {
      type: String,
      required: [true, "Doctor name is required"],
      trim: true
    },
    specialization: {
      type: String,
      required: [true, "Doctor name is required"],
      trim: true
    },
    contact_number: {
      type: Number,
      required: [true, "Doctor name is required"],
      trim: true
    },
  },
  // {
  //   timestamps: true, 
  // }
);

const Doctor = mongoose.model("Doctor", doctorSchema);

module.exports = Doctor;