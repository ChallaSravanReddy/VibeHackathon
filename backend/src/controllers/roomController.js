const Room = require('../models/roomModel');
const Test = require('../models/testModel');
const { v4: uuidv4 } = require('uuid');

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private (Creator only)
const createRoom = async (req, res) => {
    const { testId, password, startDateTime, endDateTime } = req.body;

    const test = await Test.findById(testId);
    if (!test) {
        return res.status(404).json({ message: 'Test not found' });
    }

    if (test.creator.toString() !== req.user.id) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    const roomId = uuidv4().substring(0, 8); // Short ID

    const room = await Room.create({
        roomId,
        password,
        testId,
        startDateTime,
        endDateTime,
        participants: [],
    });

    res.status(201).json(room);
};

// @desc    Join a room
// @route   POST /api/rooms/join
// @access  Private
const joinRoom = async (req, res) => {
    const { roomId, password } = req.body;

    const room = await Room.findOne({ roomId });

    if (!room) {
        return res.status(404).json({ message: 'Room not found' });
    }

    if (room.password !== password) {
        return res.status(401).json({ message: 'Invalid password' });
    }

    // Add user to participants if not already joined
    if (!room.participants.includes(req.user.id)) {
        room.participants.push(req.user.id);
        await room.save();
    }

    // Get test details (hide hidden test cases?)
    // For now return full test, filtering happens in frontend or separate endpoint
    const test = await Test.findById(room.testId);

    res.status(200).json({
        room,
        test,
    });
};

module.exports = {
    createRoom,
    joinRoom,
};
