const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');

// GET all patients
router.get('/', patientController.getAllPatients);

// POST create new patient
router.post('/', patientController.createPatient);

// GET patient by ID
router.get('/:id', patientController.getPatientById);

// DELETE patient
router.get('/delete/:id', patientController.deletePatient);

module.exports = router;
