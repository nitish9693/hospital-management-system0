const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/stats', dashboardController.getDashboardStats);
router.get('/patients', dashboardController.getAllPatients);
router.get('/doctors', dashboardController.getAllDoctors);
router.get('/appointments', dashboardController.getAllAppointments);
router.post('/appointments', dashboardController.createAppointment);
router.delete('/appointments/:id', dashboardController.deleteAppointment);

module.exports = router;
