const express = require('express');
const router = express.Router();
const labcontroller = require('../controllers/labController');
const upload = require('../middleware/upload');

router.post('/', labcontroller.addLabTest);
router.get('/', labcontroller.getAllTests);
router.get('/patient/:patientId', labcontroller.getPatientTests);
router.post('/upload', upload.single('file'), labcontroller.uploadReport);

module.exports = router;
