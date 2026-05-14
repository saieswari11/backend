const Attendance = require('../models/Attendance');
const User = require('../models/User');

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Private (Faculty/Admin)
exports.markAttendance = async (req, res) => {
    const { studentId, subject, date, status, semester } = req.body;
    try {
        const attendance = await Attendance.findOneAndUpdate(
            { student: studentId, subject, date: new Date(date) },
            { 
                student: studentId, 
                faculty: req.user._id, 
                subject, 
                date: new Date(date), 
                status, 
                semester 
            },
            { upsert: true, new: true }
        );
        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get attendance reports for faculty
// @route   GET /api/attendance/report
// @access  Private (Faculty/Admin)
exports.getAttendanceReport = async (req, res) => {
    const { subject, semester, startDate, endDate } = req.query;
    let query = {};
    if (subject) query.subject = subject;
    if (semester) query.semester = semester;
    if (startDate && endDate) {
        query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    try {
        const report = await Attendance.find(query).populate('student', 'name email');
        res.json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my attendance (Student)
// @route   GET /api/attendance/my
// @access  Private (Student)
exports.getMyAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({ student: req.user._id });
        
        // Calculate percentages per subject
        const subjects = [...new Set(attendance.map(a => a.subject))];
        const report = subjects.map(sub => {
            const subAttendance = attendance.filter(a => a.subject === sub);
            const presentCount = subAttendance.filter(a => a.status === 'Present').length;
            const percentage = (presentCount / subAttendance.length) * 100;
            return {
                subject: sub,
                totalClasses: subAttendance.length,
                present: presentCount,
                percentage: percentage.toFixed(2)
            };
        });

        res.json({ attendance, report });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
