const express = require('express');
const { markAttendance, getAttendanceReport, getMyAttendance } = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, authorize('Faculty', 'Admin'), markAttendance);
router.get('/report', protect, authorize('Faculty', 'Admin'), getAttendanceReport);
router.get('/my', protect, authorize('Student'), getMyAttendance);

module.exports = router;
