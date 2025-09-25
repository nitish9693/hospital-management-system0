
const mongoose = require("mongoose");

const medicalStoreItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },        
    price: { type: Number, required: true },      
    stock: { type: Number, required: true },      
    expiryDate: { type: Date },
    manufacturer: { type: String }
  },
  { timestamps: true }
);

const MedicalStoreItem = mongoose.model("MedicalStoreItem", medicalStoreItemSchema);

module.exports = MedicalStoreItem;
