const Test = require('../models/testModel');
const User = require('../models/userModel');

// @desc    Create a new test
// @route   POST /api/tests
// @access  Private (Creator only)
const createTest = async (req, res) => {
    const { title, description, questions, timeLimit } = req.body;

    if (!title || !description || !questions) {
        return res.status(400).json({ message: 'Please all fields' });
    }

    const test = await Test.create({
        creator: req.user.id,
        title,
        description,
        questions,
        timeLimit,
    });

    res.status(201).json(test);
};

// @desc    Get user's tests
// @route   GET /api/tests/my-tests
// @access  Private (Creator only)
const getMyTests = async (req, res) => {
    const tests = await Test.find({ creator: req.user.id });
    res.status(200).json(tests);
};

// @desc    Get test by ID
// @route   GET /api/tests/:id
// @access  Private
const getTestById = async (req, res) => {
    const test = await Test.findById(req.params.id);

    if (!test) {
        return res.status(404).json({ message: 'Test not found' });
    }

    res.status(200).json(test);
};

module.exports = {
    createTest,
    getMyTests,
    getTestById,
};
