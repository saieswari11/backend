const express = require('express');
const { uploadMaterial, getMaterials, deleteMaterial, updateDownloadCount } = require('../controllers/materialController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

router.post('/', protect, authorize('Admin', 'Faculty'), upload.single('file'), uploadMaterial);
router.get('/', protect, getMaterials);
router.delete('/:id', protect, authorize('Admin', 'Faculty'), deleteMaterial);
router.put('/:id/download', protect, updateDownloadCount);

module.exports = router;
