const express = require('express');
const router = express.Router();
const { createRoom, joinRoom } = require('../controllers/roomController');
const { getRoomResults } = require('../controllers/resultController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, createRoom);
router.post('/join', protect, joinRoom);
router.get('/:roomId/results', protect, getRoomResults);

module.exports = router;
