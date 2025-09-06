const PharmacyOrder = require('../models/PharmacyOrder');

exports.placeOrder = async (req, res) => {
  const { patientId, medications, totalPrice } = req.body;
  const order = new PharmacyOrder({ patientId, medications, totalPrice });
  await order.save();
  res.status(201).json(order);
};

exports.getOrders = async (req, res) => {
  const orders = await PharmacyOrder.find();
  res.json(orders);
};

exports.fulfillOrder = async (req, res) => {
  const order = await PharmacyOrder.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.fulfilled = true;
  await order.save();
  res.json(order);
};
