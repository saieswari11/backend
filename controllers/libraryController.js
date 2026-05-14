const Library = require('../models/Library');

// @desc    Add resource to library
// @route   POST /api/library
// @access  Private (Admin/Faculty)
exports.addResource = async (req, res) => {
    try {
        const resource = await Library.create(req.body);
        res.status(201).json(resource);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all resources with filtering
// @route   GET /api/library
// @access  Private
exports.getResources = async (req, res) => {
    const { category, subject, semester, search } = req.query;
    let query = {};
    if (category) query.category = category;
    if (subject) query.subject = subject;
    if (semester) query.semester = semester;
    if (search) query.title = { $regex: search, $options: 'i' };

    try {
        const resources = await Library.find(query);
        res.json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
