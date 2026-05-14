const express = require('express');
const { createMockTest, getMockTests, getMockTestById, submitMockTest } = require('../controllers/mockTestController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, authorize('Admin', 'Faculty'), createMockTest);
router.get('/', protect, getMockTests);
router.get('/:id', protect, getMockTestById);
router.post('/:id/submit', protect, authorize('Student'), submitMockTest);

module.exports = router;
