const express = require('express');
const router = express.Router();
const {
  addReceptionist,
  getReceptionists,
  updateReceptionist
} = require('../controllers/receptionistController');

router.post('/', addReceptionist);
router.get('/', getReceptionists);
router.put('/:id', updateReceptionist);

module.exports = router;
