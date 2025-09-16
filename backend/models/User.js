const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },
     password: {
      type: String,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
      match: [/^\d{10}$/, 'enter  valid 10-digit phone number'],
    },
    email: {
      type: String
    },
    role: {
      type: String,
      enum: [
        "admin",
        "doctor",
        "nurse",
        "receptionist",
        "lab",
        "pharmacy",
        "medicalStore",
        "patient",
      ]
    },
  },
  {
    timestamps: true, 
  }
);

const User = mongoose.model("User", userSchema)

module.exports = User;