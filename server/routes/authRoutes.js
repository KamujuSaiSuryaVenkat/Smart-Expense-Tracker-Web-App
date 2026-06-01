const express = require('express');
const router = express.Router();
const { register, login, getMe, seedSampleData, demoLogin } = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/demo', demoLogin);
router.get('/me', authMiddleware, getMe);
router.post('/seed-sample', authMiddleware, seedSampleData);

module.exports = router;
