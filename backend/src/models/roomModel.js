const mongoose = require('mongoose');

const roomSchema = mongoose.Schema(
    {
        roomId: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        testId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Test',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        participants: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
        ],
        startDateTime: {
            type: Date,
        },
        endDateTime: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

const Room = mongoose.model('Room', roomSchema);

module.exports = Room;
