const express = require('express');
const router = express.Router();
const {
  addReport,
  getReports,
  getPatientReports
} = require('../controllers/reportController');

router.post('/', addReport);
router.get('/', getReports);
router.get('/patient/:patientId', getPatientReports);

module.exports = router;
