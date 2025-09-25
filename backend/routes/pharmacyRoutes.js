const express = require('express');
const router = express.Router();
const pharmacyController = require('../controllers/pharmacyController');

// CRUD Routes
router.post('/', pharmacyController.placeOrder);            // Place order
router.get('/', pharmacyController.getOrders);              // Get all orders
router.put('/:id/fulfill', pharmacyController.fulfillOrder); // Fulfill order

module.exports = router;

