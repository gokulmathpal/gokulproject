const mongoose = require('mongoose');

const noticeSchema = mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String, required: true },
    content: { type: String, required: true },
    isNewTag: { type: Boolean, default: true } // Jo blink karne wala 'NEW' tag tha
}, {
    timestamps: true
});

module.exports = mongoose.model('Notice', noticeSchema);