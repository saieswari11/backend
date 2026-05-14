const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
    course_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }, // Optional course link
    title: { type: String, required: true },
    type: { type: String, enum: ['PDF', 'Video', 'DOC', 'PPT', 'ZIP', 'Image'], required: true },
    category: { type: String, enum: ['Notes', 'Library', 'PreviousPaper', 'VideoLecture'], default: 'Notes' },
    subject: { type: String, required: true },
    semester: { type: String },
    unit: { type: String },
    topic: { type: String },
    fileUrl: { type: String, required: true },
    thumbnail: { type: String }, // For videos
    description: { type: String },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    downloadCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Material', materialSchema);
