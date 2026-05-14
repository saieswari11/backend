const express = require('express');
const { createCourse, getCourses, getCourseById } = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.route('/')
    .get(protect, getCourses)
    .post(protect, authorize('Admin', 'Faculty'), createCourse);

router.route('/:id')
    .get(protect, getCourseById);

module.exports = router;
