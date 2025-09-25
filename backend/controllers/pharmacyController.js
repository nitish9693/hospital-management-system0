// const PharmacyOrder = require('../models/PharmacyOrder');

// exports.placeOrder = async (req, res) => {
//   const { patientId, medications, totalPrice } = req.body;
//   const order = new PharmacyOrder({ patientId, medications, totalPrice });
//   await order.save();
//   res.status(201).json(order);
// };

// exports.getOrders = async (req, res) => {
//   const orders = await PharmacyOrder.find();
//   res.json(orders);
// };

// exports.fulfillOrder = async (req, res) => {
//   const order = await PharmacyOrder.findById(req.params.id);
//   if (!order) return res.status(404).json({ message: 'Order not found' });
//   order.fulfilled = true;
//   await order.save();
//   res.json(order);
// };


const Pharmacy = require('../models/Pharmacy');  // 👈 yahi file use karenge

// Place new order
exports.placeOrder = async (req, res) => {
  try {
    const order = new Pharmacy(req.body);
    await order.save();
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Pharmacy.find();
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Fulfill order (mark dispensed)
exports.fulfillOrder = async (req, res) => {
  try {
    const order = await Pharmacy.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    order.status = "dispensed";
    await order.save();
    res.status(200).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

