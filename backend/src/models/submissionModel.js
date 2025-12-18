const mongoose = require('mongoose');

const submissionSchema = mongoose.Schema(
    {
        testId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Test',
            required: true,
        },
        questionId: {
            type: mongoose.Schema.Types.ObjectId, // Assuming embedded question in Test, we store ID
            required: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        code: {
            type: String,
            required: true,
        },
        language: {
            type: String,
            required: true,
            enum: ['python', 'javascript', 'cpp', 'java'],
        },
        status: {
            type: String,
            enum: ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Runtime Error', 'Compilation Error'],
            default: 'Wrong Answer',
        },
        score: {
            type: Number,
            default: 0,
        },
        passedTestCases: {
            type: Number,
            default: 0,
        },
        totalTestCases: {
            type: Number,
            default: 0,
        },
        executionTime: {
            type: Number, // ms
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Submission = mongoose.model('Submission', submissionSchema);

module.exports = Submission;
