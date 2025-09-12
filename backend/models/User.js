const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },
    email: {
      type: String
    },
    password: {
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
    phone: {
      type: Number,
    }
  },
  {
    timestamps: true, 
  }
);

const User = mongoose.model("User", userSchema)

module.exports = User;