const mongoose = require('mongoose');

// Student/User kaisa dikhega, uska structure banate hain
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true // Ek email se ek hi account banega
    },
    rollNumber: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'student' // By default har naya user student hoga (Admin baad mein banayenge)
    }
}, { timestamps: true }); // timestamps se pata chalega account kab bana tha

const User = mongoose.model('User', userSchema);
module.exports = User;