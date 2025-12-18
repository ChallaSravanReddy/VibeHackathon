const express = require('express');
const router = express.Router();
const { createTest, getMyTests, getTestById } = require('../controllers/testController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, createTest);
router.get('/my-tests', protect, getMyTests);
router.get('/:id', protect, getTestById);

module.exports = router;
