const express = require('express');
const router = express.Router();
const { getMatches, getAllUsers } = require('../controllers/matchController');
const { updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAllUsers);
router.get('/matches', protect, getMatches);
router.put('/profile', protect, updateProfile);

module.exports = router;
