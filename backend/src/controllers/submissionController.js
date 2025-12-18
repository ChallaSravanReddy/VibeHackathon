const Submission = require('../models/submissionModel');
const Test = require('../models/testModel');
const { runCode } = require('../services/executionService');

// @desc    Run code (Custom Input)
// @route   POST /api/run
// @access  Private
const runCodeHandler = async (req, res) => {
    const { language, code, input } = req.body;

    if (!code || !language) {
        return res.status(400).json({ message: 'Code and language are required' });
    }

    try {
        const result = await runCode(language, code, input || '');
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Submit code for evaluation
// @route   POST /api/submit
// @access  Private
const submitCode = async (req, res) => {
    const { testId, questionId, code, language } = req.body;

    try {
        const test = await Test.findById(testId);
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }

        const question = test.questions.id(questionId);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        let passed = 0;
        let totalTime = 0;
        let finalStatus = 'Accepted';

        // Iterate test cases
        for (const testCase of question.testCases) {
            const { input, output } = testCase;
            const result = await runCode(language, code, input);

            if (result.error) {
                finalStatus = result.error === 'Time Limit Exceeded' ? 'Time Limit Exceeded' : 'Runtime Error';
                break; // Stop on first error? Or continue? Usually stop or count as fail.
            }

            if (result.output === output.trim()) {
                passed++;
            } else {
                if (finalStatus === 'Accepted') finalStatus = 'Wrong Answer';
            }
            totalTime += result.executionTime;
        }

        // Calculate score
        const score = (passed / question.testCases.length) * (question.points || 10);

        const submission = await Submission.create({
            testId,
            questionId,
            userId: req.user.id,
            code,
            language,
            status: finalStatus,
            score,
            passedTestCases: passed,
            totalTestCases: question.testCases.length,
            executionTime: totalTime / question.testCases.length, // Average time
        });

        res.status(201).json(submission);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    runCodeHandler,
    submitCode,
};
