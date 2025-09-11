const express = require('express');
const router = express.Router();
const {
  addReceptionist,
  getReceptionists,
  updateReceptionist
} = require('../controllers/receptionistController');

router.post('/', receptionistController.addReceptionist);
router.get('/', receptionistController.getReceptionists);
router.put('/:id', receptionistController.updateReceptionist);

module.exports = router;
