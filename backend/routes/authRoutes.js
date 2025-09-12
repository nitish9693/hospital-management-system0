// const express = require('express');
// const router = express.Router();
// const { register, login } = require('../controllers/authController');

// router.post('/register', authController.register);
// router.post('/login', authController.login);

// module.exports = router;


// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController'); // ✅ destructuring sahi hai

router.post('/register', register); // ✅ direct function use karna hoga
router.post('/login', login);

module.exports = router;
