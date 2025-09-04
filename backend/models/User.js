const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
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
      ],
      required: true,
    },
    phone: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("User", userSchema);