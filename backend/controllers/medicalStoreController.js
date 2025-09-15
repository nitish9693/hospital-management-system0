// const MedicalStoreItem = require('../models/MedicalStoreItem');

// exports.addMedicine = async (req, res) => {
//   const item = new MedicalStoreItem(req.body);
//   await item.save();
//   res.status(201).json(item);
// };

// exports.getAllMedicines = async (req, res) => {
//   const items = await MedicalStoreItem.find();
//   res.json(items);
// };

// exports.updateMedicine = async (req, res) => {
//   const updated = await MedicalStoreItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updated);
// };

// exports.deleteMedicine = async (req, res) => {
//   await MedicalStoreItem.findByIdAndDelete(req.params.id);
//   res.json({ message: 'Medicine deleted' });
// };


const MedicalStoreItem = require('../models/MedicalStoreItem');

// Add new item
exports.addItem = async (req, res) => {
  try {
    const item = new MedicalStoreItem(req.body);
    await item.save();
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all items
exports.getItems = async (req, res) => {
  try {
    const items = await MedicalStoreItem.find();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single item by ID
exports.getItemById = async (req, res) => {
  try {
    const item = await MedicalStoreItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update item by ID
exports.updateItem = async (req, res) => {
  try {
    const item = await MedicalStoreItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete item by ID
exports.deleteItem = async (req, res) => {
  try {
    const item = await MedicalStoreItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.status(200).json({ success: true, message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
