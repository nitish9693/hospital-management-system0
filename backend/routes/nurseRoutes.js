const express = require('express');
const router = express.Router();
const controller = require('../controllers/nurseController');

router.post('/', controller.addNurse);
router.get('/', controller.getAllNurses);
router.put('/:id', controller.updateNurse);
router.delete('/:id', controller.deleteNurse);

module.exports = router;
