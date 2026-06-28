const express = require('express');
const router = express.Router();
const { getBrands, createBrand } = require('../controllers/brandController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getBrands);
router.post('/', protect, upload.single('logo'), createBrand);

module.exports = router;
