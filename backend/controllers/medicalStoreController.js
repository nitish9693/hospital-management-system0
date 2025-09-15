const MedicalStoreItem = require('../models/MedicalStoreItem');

exports.addMedicine = async (req, res) => {
  const item = new MedicalStoreItem(req.body);
  await item.save();
  res.status(201).json(item);
};

exports.getAllMedicines = async (req, res) => {
  const items = await MedicalStoreItem.find();
  res.json(items);
};

exports.updateMedicine = async (req, res) => {
  const updated = await MedicalStoreItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteMedicine = async (req, res) => {
  await MedicalStoreItem.findByIdAndDelete(req.params.id);
  res.json({ message: 'Medicine deleted' });
};


