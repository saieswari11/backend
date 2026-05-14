const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    feedbackType: { type: String, enum: ['Course', 'Faculty', 'General'], required: true },
    comment: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5 },
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);
