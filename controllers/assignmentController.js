const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');

// @desc    Create new assignment
// @route   POST /api/assignments
// @access  Private (Faculty/Admin)
exports.createAssignment = async (req, res) => {
    const { title, description, course, dueDate, totalMarks, category, subject } = req.body;
    try {
        const assignment = await Assignment.create({
            title,
            description,
            course,
            dueDate,
            totalMarks,
            category,
            subject,
            fileUrl: req.file ? `/uploads/${req.file.filename}` : null,
            faculty: req.user._id
        });
        res.status(201).json(assignment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find().populate('faculty', 'name');
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.submitAssignment = async (req, res) => {
    const { assignmentId, codeContent } = req.body;
    try {
        if (!assignmentId) {
            return res.status(400).json({ message: 'Assignment ID is required' });
        }
        
        // Basic Plagiarism Check Logic (Token-based overlap)
        let plagiarismScore = 0;
        let plagiarismReport = "Clean submission.";
        
        if (codeContent) {
            const tokens = codeContent.toLowerCase().split(/\s+/).filter(t => t.length > 3);
            const otherSubmissions = await Submission.find({ assignment: assignmentId });
            
            for (let sub of otherSubmissions) {
                if (!sub.codeContent) continue;
                const otherTokens = sub.codeContent.toLowerCase().split(/\s+/).filter(t => t.length > 3);
                const intersection = tokens.filter(t => otherTokens.includes(t));
                const similarity = (intersection.length / Math.max(tokens.length, 1)) * 100;
                
                if (similarity > plagiarismScore) {
                    plagiarismScore = Math.round(similarity);
                    if (plagiarismScore > 80) plagiarismReport = "High similarity detected with another student.";
                    else if (plagiarismScore > 30) plagiarismReport = "Moderate similarity detected. Review required.";
                }
            }
        }

        const submission = await Submission.create({
            assignment: assignmentId,
            student: req.user._id,
            fileUrl: req.file ? `/uploads/${req.file.filename}` : null,
            codeContent,
            plagiarismScore,
            plagiarismReport
        });
        res.status(201).json(submission);
    } catch (error) {
        console.error('Submission Error:', error);
        res.status(500).json({ message: error.message });
    }
};

exports.getMySubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({ student: req.user._id }).populate('assignment');
        res.json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAssignmentSubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({ assignment: req.params.assignmentId }).populate('student', 'name email');
        res.json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.evaluateSubmission = async (req, res) => {
    const { marks, feedback } = req.body;
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ message: 'Submission not found' });

        submission.marks = marks;
        submission.feedback = feedback;
        submission.status = 'Graded';

        await submission.save();
        res.json(submission);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
