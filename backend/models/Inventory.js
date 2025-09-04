const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    item_name: {
      type: String
    },
    quantity: {
      type: Number
    },
    location: {
      type: String
    },
  },
  {
    timestamps: true, 
  }
);

const Inventory = mongoose.model("Inventory", inventorySchema);

module.exports = Inventory;