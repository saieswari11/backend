const Material = require('../models/Material');

exports.uploadMaterial = async (req, res) => {
    const { title, type, category, subject, semester, unit, topic, description } = req.body;
    
    if (!req.file && type !== 'Video') {
        return res.status(400).json({ message: 'File is required for this type' });
    }

    try {
        const material = new Material({
            title,
            type,
            category,
            subject,
            semester,
            unit,
            topic,
            description,
            fileUrl: req.file ? `/uploads/${req.file.filename}` : req.body.fileUrl,
            thumbnail: req.body.thumbnail,
            uploadedBy: req.user._id
        });

        const createdMaterial = await material.save();
        res.status(201).json(createdMaterial);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMaterials = async (req, res) => {
    const { category, subject, semester, type } = req.query;
    let query = {};
    if (category) query.category = category;
    if (subject) query.subject = subject;
    if (semester) query.semester = semester;
    if (type) query.type = type;

    try {
        const materials = await Material.find(query).populate('uploadedBy', 'name email');
        res.json(materials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteMaterial = async (req, res) => {
    try {
        const material = await Material.findById(req.params.id);
        if (!material) return res.status(404).json({ message: 'Material not found' });
        
        if (material.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await material.deleteOne();
        res.json({ message: 'Material removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateDownloadCount = async (req, res) => {
    try {
        const material = await Material.findById(req.params.id);
        if (!material) return res.status(404).json({ message: 'Material not found' });
        
        material.downloadCount += 1;
        await material.save();
        res.json({ downloadCount: material.downloadCount });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
