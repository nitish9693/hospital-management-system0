const express = require('express');
const router = express.Router();
const { placeOrder, getOrders, fulfillOrder } = require('../controllers/pharmacyController');

router.post('/', pharmacyController.placeOrder);
router.get('/', pharmacyController.getOrders);
router.put('/:id/fulfill', pharmacyController.fulfillOrder);

module.exports = router;
