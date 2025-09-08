const express = require('express');
const router = express.Router();
const { placeOrder, getOrders, fulfillOrder } = require('../controllers/pharmacyController');

router.post('/', placeOrder);
router.get('/', getOrders);
router.put('/:id/fulfill', fulfillOrder);

module.exports = router;
