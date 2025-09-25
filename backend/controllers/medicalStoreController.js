const MedicalStoreItem = require('../models/MedicalStore');  

exports.addMedicine = async (req, res) => {
  try {
    const item = new MedicalStoreItem(req.body);
    await item.save();
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllMedicines = async (req, res) => {
  try {
    const items = await MedicalStoreItem.find();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateMedicine = async (req, res) => {
  try {
    const item = await MedicalStoreItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteMedicine = async (req, res) => {
  try {
    const item = await MedicalStoreItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.status(200).json({ success: true, message: "Medicine deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
