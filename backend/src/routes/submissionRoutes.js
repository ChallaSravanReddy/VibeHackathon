const express = require('express');
const router = express.Router();
const { runCodeHandler, submitCode } = require('../controllers/submissionController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/run', protect, runCodeHandler);
router.post('/submit', protect, submitCode);

// Optional: Get submissions for a user/test
// router.get('/my-submissions', protect, getMySubmissions);

module.exports = router;
