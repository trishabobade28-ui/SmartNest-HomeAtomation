const express = require('express');
const router = express.Router();
const { createEnquiry, getEnquiries, updateEnquiryStatus } = require('../controllers/enquiryController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', createEnquiry);
router.get('/', protect, getEnquiries);
router.put('/:id', protect, updateEnquiryStatus);

module.exports = router;
