const Submission = require('../models/submissionModel');
const Room = require('../models/roomModel');
const User = require('../models/userModel');

// @desc    Get results for a room
// @route   GET /api/rooms/:roomId/results
// @access  Private
const getRoomResults = async (req, res) => {
    try {
        const room = await Room.findOne({ roomId: req.params.roomId });
        if (!room) return res.status(404).json({ message: 'Room not found' });

        // Find all submissions for this room's test
        // Usually we want the *best* submission per user if multiple allowed
        const submissions = await Submission.find({ testId: room.testId })
            .populate('userId', 'name')
            .sort({ score: -1, executionTime: 1 });

        // Group by user (take highest score)
        const userBest = {};
        submissions.forEach(sub => {
            if (!userBest[sub.userId._id] || userBest[sub.userId._id].score < sub.score) {
                userBest[sub.userId._id] = {
                    id: sub._id,
                    userName: sub.userId.name,
                    score: sub.score,
                    passedTestCases: sub.passedTestCases,
                    executionTime: sub.executionTime
                };
            }
        });

        res.json(Object.values(userBest));
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getRoomResults };
