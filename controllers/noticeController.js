const Notice = require('../models/Notice');

// 1. Admin ke liye: Naya notice database mein Save karna
const createNotice = async (req, res) => {
    try {
        const { title, date, content, isNewTag } = req.body;

        const notice = await Notice.create({
            title,
            date,
            content,
            isNewTag
        });

        res.status(201).json({ message: "Notice successfully published! 🎉", notice });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

// 2. Student ke liye: Saare notices database se Nikaalna (taaki dashboard par dikhein)
const getNotices = async (req, res) => {
    try {
        // Sabse naye notices sabse upar aayenge (sort by timestamp)
        const notices = await Notice.find().sort({ createdAt: -1 });
        res.status(200).json(notices);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createNotice, getNotices };