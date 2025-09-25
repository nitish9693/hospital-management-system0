// const Nurse = require('../models/Nurse');

// exports.addNurse = async (req, res) => {
//   const nurse = new Nurse(req.body);
//   await nurse.save();
//   res.status(201).json(nurse);
// };

// exports.getAllNurses = async (req, res) => {
//   const nurses = await Nurse.find();
//   res.json(nurses);
// };

// exports.updateNurse = async (req, res) => {
//   const updated = await Nurse.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updated);
// };

// exports.deleteNurse = async (req, res) => {
//   await Nurse.findByIdAndDelete(req.params.id);
//   res.json({ message: 'Nurse deleted' });
// };


const Nurse = require('../models/Nurse');

// Add Nurse
exports.addNurse = async (req, res) => {
  try {
    const nurse = new Nurse(req.body);
    await nurse.save();
    res.status(201).json({ success: true, data: nurse });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Nurses
exports.getAllNurses = async (req, res) => {
  try {
    const nurses = await Nurse.find();
    res.status(200).json({ success: true, data: nurses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Nurse
exports.updateNurse = async (req, res) => {
  try {
    const updated = await Nurse.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Nurse not found" });
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Nurse
exports.deleteNurse = async (req, res) => {
  try {
    const deleted = await Nurse.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Nurse not found" });
    res.status(200).json({ success: true, message: "Nurse deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
