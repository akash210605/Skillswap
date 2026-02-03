const User = require('../models/User');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.bio = req.body.bio || user.bio;
            user.skillsHave = req.body.skillsHave || user.skillsHave;
            user.skillsWant = req.body.skillsWant || user.skillsWant;

            if (req.body.password) {
                // In a real app we'd hash this here or in a pre-save hook.
                // For simplicity reusing the logic if needed or relying on authController.
                // Assuming profile update might not change password often, or handled separately.
                // Let's add hashing here to be safe if they send it.
                const bcrypt = require('bcryptjs');
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(req.body.password, salt);
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                item: updatedUser.bio,
                skillsHave: updatedUser.skillsHave,
                skillsWant: updatedUser.skillsWant,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    updateProfile,
};
