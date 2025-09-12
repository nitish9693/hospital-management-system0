const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String
    },
     password: {
      type: String
    },
    phone: {
      type: Number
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