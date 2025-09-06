const express = require('express');
const router = express.Router();
const controller = require('../controllers/labController');
const upload = require('../middleware/upload');

router.post('/', controller.addLabTest);
router.get('/', controller.getAllTests);
router.get('/patient/:patientId', controller.getPatientTests);
router.post('/upload', upload.single('file'), controller.uploadReport);

module.exports = router;
