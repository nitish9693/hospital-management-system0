const Nurse = require('../models/Nurse');

exports.addNurse = async (req, res) => {
  const nurse = new Nurse(req.body);
  await nurse.save();
  res.status(201).json(nurse);
};

exports.getAllNurses = async (req, res) => {
  const nurses = await Nurse.find();
  res.json(nurses);
};

exports.updateNurse = async (req, res) => {
  const updated = await Nurse.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteNurse = async (req, res) => {
  await Nurse.findByIdAndDelete(req.params.id);
  res.json({ message: 'Nurse deleted' });
};
