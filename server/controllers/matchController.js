const User = require('../models/User');

// @desc    Get matched users (Users who HAVE what the current user WANTS)
// @route   GET /api/users/matches
// @access  Private
const getMatches = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        if (!currentUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        const myWants = new Set(currentUser.skillsWant.map(s => s.toLowerCase()));

        // Fetch all users (excluding self) - In production, use DB filtering. 
        // Fetching all to demonstrate application-level O(N) filtering logic.
        const allUsers = await User.find({ _id: { $ne: currentUser._id } }).select('-password');

        // O(N) Filtering Logic
        const matches = allUsers.filter(user => {
            // Check if this user HAS any skill that I WANT
            // O(M) where M is number of skills (small constant), so overall O(N)
            return user.skillsHave.some(skill => myWants.has(skill.toLowerCase()));
        });

        res.status(200).json(matches);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users (Marketplace)
// @route   GET /api/users
// @access  Private
const getAllUsers = async (req, res) => {
    try {
        // Return all users except current one for the general feed
        const users = await User.find({ _id: { $ne: req.user.id } }).select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getMatches,
    getAllUsers,
};
