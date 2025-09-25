// const mongoose = require("mongoose");

// const pharmacySchema = new mongoose.Schema(
//   {
//     patient: {
//       type: String
//     },
//     pharmacy_staff: {
//       type: String
//     },
//     medicine_name: {
//       type: String
//     },
//     quantity: {
//       type: Number
//     },
//     status: {
//       type: String,
//       enum: ["dispensed", "pending"]
//     }
//   },
//   {
//     timestamps: true, 
//   }
// );

// const Pharmacy = mongoose.model("Pharmacy", pharmacySchema);

// module.exports = Pharmacy;


const mongoose = require("mongoose");

const pharmacySchema = new mongoose.Schema(
  {
    patient: {
      type: String,
      required: true
    },
    pharmacy_staff: {
      type: String,
      required: true
    },
    medicine_name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["dispensed", "pending"],
      default: "pending"
    }
  },
  {
    timestamps: true,
  }
);

const Pharmacy = mongoose.model("Pharmacy", pharmacySchema);

module.exports = Pharmacy;

