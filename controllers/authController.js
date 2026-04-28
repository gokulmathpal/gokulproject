const User = require('../models/User'); // Aapka Student/User model
const bcrypt = require('bcryptjs'); // Password encrypt karne ke liye
const jwt = require('jsonwebtoken'); // Digital ID/Token banane ke liye

// ================== 1. STUDENT REGISTER ==================
const register = async (req, res) => {
    try {
        const { name, rollNumber, password } = req.body;
        
        // Check karein ki roll number pehle se toh nahi hai
        const userExists = await User.findOne({ rollNumber });
        if (userExists) {
            return res.status(400).json({ message: "Roll Number already registered!" });
        }

        // Password ko hash (secure) karna
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Naya student database mein save karna
        const user = await User.create({
            name,
            rollNumber,
            password: hashedPassword
        });

        res.status(201).json({ message: "Student registered successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// ================== 2. STUDENT LOGIN ==================
const login = async (req, res) => {
    try {
        const { rollNumber, password } = req.body;

        // Student ko database mein dhoondhna
        const user = await User.findOne({ rollNumber });
        if (!user) {
            return res.status(400).json({ message: "Invalid Roll Number or Password" });
        }

        // Password match karna
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Roll Number or Password" });
        }

        // Success hone par Token (ID Card) banana
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '30d' });

        res.status(200).json({
            message: "Login successful",
            token,
            name: user.name
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// ================== 3. GET STUDENT PROFILE ==================
const getProfile = async (req, res) => {
    try {
        // req.user middleware se aata hai, wahan se student ki details nikalna
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// ================== 4. ADMIN LOGIN (Naya Taala) ==================
const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Admin ka fix username aur password (Aap ise baad mein badal sakte hain)
        if (username === 'admin' && password === 'bias123') {
            // Admin ko Master Key (Token) dena
            const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'secretkey', { expiresIn: '1d' });
            res.status(200).json({ message: "Admin Login Successful", token });
        } else {
            res.status(401).json({ message: "Galat Username ya Password!" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// ================== SABKO EXPORT KARNA (Zaroori) ==================
module.exports = { register, login, getProfile, adminLogin };