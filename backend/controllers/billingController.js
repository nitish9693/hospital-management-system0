const Billing = require('../models/Billing');

exports.createBill = async (req, res) => {
  const billing = new Billing(req.body);
  await billing.save();
  res.status(201).json(billing);
};

exports.getBills = async (req, res) => {
  const bills = await Billing.find();
  res.json(bills);
};
