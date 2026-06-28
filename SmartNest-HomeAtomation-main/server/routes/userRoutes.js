const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Enquiry = require('../models/Enquiry');
const { protectUser } = require('../middleware/authMiddleware');

/**
 * @desc    Get user profile
 * @route   GET /api/user/profile
 * @access  Private
 */
router.get('/profile', protectUser, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-passwordHash');
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ success: false, message: 'Server error fetching profile' });
  }
});

/**
 * @desc    Get logged in user's enquiries
 * @route   GET /api/user/enquiries
 * @access  Private
 */
router.get('/enquiries', protectUser, async (req, res) => {
  try {
    const enquiries = await Enquiry.find({
      $or: [
        { user: req.user._id },
        { email: req.user.email }
      ]
    })
    .populate({
      path: 'product',
      select: 'name slug sku image brand price availabilityStatus description',
      populate: { path: 'brand', select: 'name' }
    })
    .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries
    });
  } catch (error) {
    console.error('Error fetching user enquiries:', error);
    res.status(500).json({ success: false, message: 'Server error fetching enquiries' });
  }
});

/**
 * @desc    Get logged in user's wishlist
 * @route   GET /api/user/wishlist
 * @access  Private
 */
router.get('/wishlist', protectUser, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'wishlist',
      populate: { path: 'brand', select: 'name' }
    });

    res.status(200).json({
      success: true,
      data: user.wishlist
    });
  } catch (error) {
    console.error('Error fetching user wishlist:', error);
    res.status(500).json({ success: false, message: 'Server error fetching wishlist' });
  }
});

/**
 * @desc    Toggle item in wishlist
 * @route   POST /api/user/wishlist/toggle
 * @access  Private
 */
router.post('/wishlist/toggle', protectUser, async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ success: false, message: 'Please provide a product ID' });
    }

    const user = await User.findById(req.user._id);
    if (!user.wishlist) {
      user.wishlist = [];
    }

    const index = user.wishlist.findIndex(id => id && id.toString() === productId.toString());

    if (index === -1) {
      user.wishlist.push(productId);
    } else {
      user.wishlist.splice(index, 1);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: index === -1 ? 'Product added to wishlist' : 'Product removed from wishlist',
      wishlist: user.wishlist
    });
  } catch (error) {
    console.error('Error toggling wishlist:', error);
    res.status(500).json({ success: false, message: 'Server error updating wishlist' });
  }
});

module.exports = router;
