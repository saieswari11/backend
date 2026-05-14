const MockTest = require('../models/MockTest');

exports.createMockTest = async (req, res) => {
    try {
        const test = await MockTest.create({
            ...req.body,
            faculty: req.user._id
        });
        res.status(201).json(test);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMockTests = async (req, res) => {
    try {
        const tests = await MockTest.find().populate('faculty', 'name');
        res.json(tests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMockTestById = async (req, res) => {
    try {
        const test = await MockTest.findById(req.params.id);
        if (!test) return res.status(404).json({ message: 'Mock Test not found' });
        res.json(test);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.submitMockTest = async (req, res) => {
    const { answers } = req.body;
    try {
        const test = await MockTest.findById(req.params.id);
        if (!test) return res.status(404).json({ message: 'Mock Test not found' });

        let score = 0;
        const results = test.questions.map((q, idx) => {
            const isCorrect = q.correctAnswer === answers[idx];
            if (isCorrect) score += 1;
            return {
                question: q.questionText,
                correct: isCorrect,
                section: q.section
            };
        });

        res.json({ score, totalQuestions: test.questions.length, results });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
