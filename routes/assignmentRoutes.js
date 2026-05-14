const express = require('express');
const { 
    createAssignment, 
    getAssignments, 
    submitAssignment, 
    getMySubmissions,
    getAssignmentSubmissions,
    evaluateSubmission
} = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

router.post('/', protect, authorize('Faculty', 'Admin'), upload.single('file'), createAssignment);
router.get('/', protect, getAssignments);
router.post('/submit', protect, authorize('Student'), upload.single('file'), submitAssignment);
router.get('/submissions/my', protect, authorize('Student'), getMySubmissions);

// Faculty routes
router.get('/:assignmentId/submissions', protect, authorize('Faculty', 'Admin'), getAssignmentSubmissions);
router.put('/submissions/:id/evaluate', protect, authorize('Faculty', 'Admin'), evaluateSubmission);

module.exports = router;
