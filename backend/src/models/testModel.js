const mongoose = require('mongoose');

const testCaseSchema = mongoose.Schema({
    input: { type: String, required: true },
    output: { type: String, required: true },
    isHidden: { type: Boolean, default: false },
});

const questionSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    inputFormat: { type: String },
    outputFormat: { type: String },
    sampleInput: { type: String },
    sampleOutput: { type: String },
    testCases: [testCaseSchema],
    points: { type: Number, default: 10 },
});

const testSchema = mongoose.Schema(
    {
        creator: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        questions: [questionSchema],
        timeLimit: {
            type: Number, // in minutes
            default: 60,
        },
    },
    {
        timestamps: true,
    }
);

const Test = mongoose.model('Test', testSchema);

module.exports = Test;
