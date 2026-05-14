const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
    title: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    subject: { type: String, required: true },
    questions: [{
        questionText: String,
        options: [String],
        correctAnswer: Number, // Index of options
        explanation: String
    }],
    duration: { type: Number, default: 30 }, // Minutes
    totalMarks: { type: Number },
    negativeMarking: { type: Number, default: 0 },
    passingCriteria: { type: Number, default: 40 }, // Percentage
    category: { type: String, enum: ['MCQ', 'Coding'], default: 'MCQ' },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);
