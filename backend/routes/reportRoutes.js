const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

// Routes
router.post('/', reportController.addReport);         // Add new report
router.get('/', reportController.getReports);         // Get all reports
router.get('/patient/:patientId', reportController.getPatientReports); // Get reports for a specific patient

module.exports = router;
