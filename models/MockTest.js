const mongoose = require('mongoose');

const mockTestSchema = new mongoose.Schema({
    title: { type: String, required: true },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    subject: { type: String, required: true },
    type: { type: String, enum: ['Aptitude', 'Coding', 'Technical', 'Placement'], default: 'Technical' },
    questions: [{
        questionText: String,
        options: [String],
        correctAnswer: Number,
        section: String // e.g., 'Quantitative', 'Verbal', 'Technical'
    }],
    duration: { type: Number, default: 60 }, // Minutes
    totalMarks: { type: Number },
    passingCriteria: { type: Number, default: 50 },
    tabSwitchLimit: { type: Number, default: 3 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('MockTest', mockTestSchema);
