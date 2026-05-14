const Attendance = require('../models/Attendance');
const Feedback = require('../models/Feedback');

// @desc    Mark attendance
// @route   POST /api/progress/attendance
// @access  Private (Faculty/Admin)
exports.markAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.create(req.body);
        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my attendance
// @route   GET /api/progress/attendance/my
// @access  Private (Student)
exports.getMyAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({ student: req.user._id }).populate('course');
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Submit feedback
// @route   POST /api/progress/feedback
// @access  Private (Student)
exports.submitFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.create({
            ...req.body,
            student: req.user._id
        });
        res.status(201).json(feedback);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
