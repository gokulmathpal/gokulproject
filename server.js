const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // Database connection file
const cors = require('cors'); // Frontend ko jodne ke liye

// Environment variables load karna
dotenv.config();

// Database se connect karna
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ================= ROUTING =================
// 1. Student Login/Register ka rasta
app.use('/api/auth', require('./routes/authRoutes'));

// 2. NAYA RASTA: Notices (Announcements) ke liye
app.use('/api/notices', require('./routes/noticeRoutes'));
// ===========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});