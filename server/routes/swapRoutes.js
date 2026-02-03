const express = require('express');
const router = express.Router();
const { sendSwapRequest, getMySwaps, updateSwapStatus } = require('../controllers/swapController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, sendSwapRequest);
router.get('/', protect, getMySwaps);
router.put('/:id', protect, updateSwapStatus);

module.exports = router;
