const express = require('express');
const { addResource, getResources } = require('../controllers/libraryController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, authorize('Admin', 'Faculty'), addResource);
router.get('/', protect, getResources);

module.exports = router;
