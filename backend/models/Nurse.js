const mongoose = require("mongoose");

const nurseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Users collection से relation
      required: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    contact_number: {
      type: String,
    },
  },
  {
    timestamps: true, 
  }
);