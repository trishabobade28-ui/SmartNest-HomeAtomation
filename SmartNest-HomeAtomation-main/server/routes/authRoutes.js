const express = require('express');
const router = express.Router();
const { loginAdmin, registerUser, loginUser } = require('../controllers/authController');

router.post('/login', loginAdmin);
router.post('/register', registerUser);
router.post('/customer-login', loginUser);

module.exports = router;
