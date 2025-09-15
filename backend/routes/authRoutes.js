
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController'); // ✅ destructuring sahi hai

router.post('/register', register); // ✅ direct function use karna hoga
router.post('/login', login);

module.exports = router;
