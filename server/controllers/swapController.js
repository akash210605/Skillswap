const SwapRequest = require('../models/SwapRequest');
const User = require('../models/User');

// @desc    Send a swap request
// @route   POST /api/swaps
// @access  Private
const sendSwapRequest = async (req, res) => {
    try {
        const { receiverId, message } = req.body;

        if (!receiverId) {
            return res.status(400).json({ message: 'Receiver ID is required' });
        }

        // Check if request already exists
        const existingRequest = await SwapRequest.findOne({
            sender: req.user.id,
            receiver: receiverId,
            status: 'pending',
        });

        if (existingRequest) {
            return res.status(400).json({ message: 'Request already sent' });
        }

        const swapRequest = await SwapRequest.create({
            sender: req.user.id,
            receiver: receiverId,
            message,
        });

        res.status(201).json(swapRequest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my swap requests (Sent and Received)
// @route   GET /api/swaps
// @access  Private
const getMySwaps = async (req, res) => {
    try {
        const sent = await SwapRequest.find({ sender: req.user.id })
            .populate('receiver', 'name email skillsHave skillsWant')
            .sort({ createdAt: -1 });

        const received = await SwapRequest.find({ receiver: req.user.id })
            .populate('sender', 'name email skillsHave skillsWant')
            .sort({ createdAt: -1 });

        res.status(200).json({ sent, received });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update swap request status (Accept/Reject)
// @route   PUT /api/swaps/:id
// @access  Private
const updateSwapStatus = async (req, res) => {
    try {
        const { status } = req.body; // 'accepted' or 'rejected'
        const swapRequest = await SwapRequest.findById(req.params.id);

        if (!swapRequest) {
            return res.status(404).json({ message: 'Request not found' });
        }

        // Ensure only the receiver can update the status
        if (swapRequest.receiver.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        swapRequest.status = status;
        await swapRequest.save();

        res.status(200).json(swapRequest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    sendSwapRequest,
    getMySwaps,
    updateSwapStatus,
};
