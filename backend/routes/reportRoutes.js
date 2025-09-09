const express = require('express');
const router = express.Router();
const {
  addReport,
  getReports,
  getPatientReports
} = require('../controllers/reportController');

router.post('/', reportController.addReport);
router.get('/', reportController.getReports);
router.get('/patient/:patientId', reportController.getPatientReports);

module.exports = router;
