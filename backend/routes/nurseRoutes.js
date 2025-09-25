const express = require('express');
const router = express.Router();
const nurseController = require('../controllers/nurseController');

// CRUD Routes
router.post('/', nurseController.addNurse);
router.get('/', nurseController.getAllNurses);
router.put('/:id', nurseController.updateNurse);
router.delete('/:id', nurseController.deleteNurse);

module.exports = router;
