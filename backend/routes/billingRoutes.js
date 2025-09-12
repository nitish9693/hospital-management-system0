// const express = require('express');
// const router = express.Router();
// const { createBill, getBills } = require('../controllers/billingController');

// router.post('/', billingController.createBill);
// router.get('/', billingController.getBills);

// module.exports = router;

// const express = require("express");
// const router = express.Router();
// const billingController = require("../controllers/billingController");

// router.post("/", billingController.createBill);
// router.get("/", billingController.getAllBills);
// router.get("/:id", billingController.getBillById);
// router.put("/:id", billingController.updateBill);
// router.delete("/:id", billingController.deleteBill);

// module.exports = router;



// routes/billingRoutes.js
const express = require("express");
const router = express.Router();
const billingController = require("../controllers/billingController");

// ✅ Create new bill
router.post("/", billingController.createBill);

// ✅ Get all bills
router.get("/", billingController.getAllBills);

// ✅ Get bill by ID
router.get("/:id", billingController.getBillById);

// ✅ Update bill
router.put("/:id", billingController.updateBill);

// ✅ Delete bill
router.delete("/:id", billingController.deleteBill);

module.exports = router;

