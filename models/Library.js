const mongoose = require('mongoose');

const librarySchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: String,
    category: { type: String, enum: ['e-book', 'journal', 'research-paper'], required: true },
    subject: String,
    semester: Number,
    fileUrl: { type: String, required: true },
    thumbnailUrl: String,
}, { timestamps: true });

module.exports = mongoose.model('Library', librarySchema);
