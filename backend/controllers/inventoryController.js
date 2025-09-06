const Inventory = require('../models/Inventory');

exports.addItem = async (req, res) => {
  const item = new Inventory(req.body);
  await item.save();
  res.status(201).json(item);
};

exports.getAllItems = async (req, res) => {
  const items = await Inventory.find();
  res.json(items);
};

exports.updateItem = async (req, res) => {
  const updated = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteItem = async (req, res) => {
  await Inventory.findByIdAndDelete(req.params.id);
  res.json({ message: 'Item deleted' });
};
