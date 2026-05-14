const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
    assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileUrl: { type: String },
    codeContent: { type: String }, // For coding assignments
    submittedAt: { type: Date, default: Date.now },
    marks: { type: Number },
    feedback: { type: String },
    plagiarismScore: { type: Number, default: 0 },
    plagiarismReport: { type: String }, // Summary or path
    status: { type: String, enum: ['Pending', 'Graded'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
