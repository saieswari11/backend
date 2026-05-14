const express = require('express');
const { markAttendance, getMyAttendance, submitFeedback } = require('../controllers/progressController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/attendance', protect, authorize('Admin', 'Faculty'), markAttendance);
router.get('/attendance/my', protect, authorize('Student'), getMyAttendance);
router.post('/feedback', protect, authorize('Student'), submitFeedback);

module.exports = router;
