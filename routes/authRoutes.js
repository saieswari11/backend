const express = require('express');
const { 
    registerUser, 
    loginUser, 
    getUserProfile, 
    getStudents,
    forgotPassword, 
    resetPassword 
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.get('/students', protect, authorize('Faculty', 'Admin'), getStudents);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

module.exports = router;
