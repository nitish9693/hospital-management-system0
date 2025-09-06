const Receptionist = require('../models/Receptionist');

exports.addReceptionist = async (req, res) => {
  const { name, shift, contact } = req.body;
  const receptionist = new Receptionist({ name, shift, contact });
  await receptionist.save();
  res.status(201).json(receptionist);
};

exports.getReceptionists = async (req, res) => {
  const receptionists = await Receptionist.find();
  res.json(receptionists);
};

exports.updateReceptionist = async (req, res) => {
  const updated = await Receptionist.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Receptionist not found' });
  res.json(updated);
};
exports.deleteReceptionist = async (req, res) => {
  const deleted = await Receptionist.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Receptionist not found' });
  res.json({ message: 'Receptionist deleted' });
};
