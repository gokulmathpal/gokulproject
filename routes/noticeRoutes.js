const express = require('express');
const router = express.Router();
const { createNotice, getNotices } = require('../controllers/noticeController');

// Jab koi GET karega toh saare notice milenge (Students ke liye)
router.get('/', getNotices);

// Jab koi POST karega toh naya notice banega (Admin ke liye)
router.post('/create', createNotice);

module.exports = router;