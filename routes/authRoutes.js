const express = require('express');
const router = express.Router();

const { register, login, getProfile, adminLogin } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware'); // Guard ko sahi se import kiya

// ================= STUDENT ROUTES =================
router.post('/register', register);
router.post('/login', login);
// Yahan /profile par pehle Guard check karega, phir Profile dega
router.get('/profile', authMiddleware, getProfile); 

// ================= ADMIN ROUTE =================
router.post('/admin-login', adminLogin);

module.exports = router;