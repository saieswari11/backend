const express = require('express');
const { createQuiz, getQuizzes, getQuizById, submitQuiz } = require('../controllers/quizController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, authorize('Admin', 'Faculty'), createQuiz);
router.get('/', protect, getQuizzes);
router.get('/:id', protect, getQuizById);
router.post('/:id/submit', protect, authorize('Student'), submitQuiz);

module.exports = router;
