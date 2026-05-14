const Quiz = require('../models/Quiz');

// @desc    Create new quiz
// @route   POST /api/quizzes
// @access  Private (Faculty/Admin)
exports.createQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.create({
            ...req.body,
            faculty: req.user._id
        });
        res.status(201).json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find().populate('faculty', 'name');
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
        res.json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.submitQuiz = async (req, res) => {
    const { answers } = req.body; // Array of selected indexes
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

        let score = 0;
        const results = quiz.questions.map((q, idx) => {
            const isCorrect = q.correctAnswer === answers[idx];
            if (isCorrect) score += 1;
            else if (quiz.negativeMarking > 0) score -= quiz.negativeMarking;
            
            return {
                question: q.questionText,
                correct: isCorrect,
                correctAnswer: q.options[q.correctAnswer],
                explanation: q.explanation
            };
        });

        // Placeholder for saving history (could be a QuizResult model)
        res.json({ score, totalQuestions: quiz.questions.length, results });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
