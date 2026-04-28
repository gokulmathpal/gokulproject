const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // Frontend se aaya hua token (ID Card) lena
    const authHeader = req.header('Authorization');
    
    if (!authHeader) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    try {
        // "Bearer xyz..." se sirf "xyz..." (token) nikalna
        const token = authHeader.split(" ")[1];
        
        // Token check karna ki asli hai ya nakli
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
        req.user = decoded; // Student ki detail aage bhej dena
        next(); // Guard ne andar jane diya
    } catch (err) {
        res.status(401).json({ message: "Token is not valid" });
    }
};

// Yahan hum exact isi naam se export kar rahe hain
module.exports = authMiddleware;