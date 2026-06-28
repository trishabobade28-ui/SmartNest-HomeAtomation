const Brand = require('../models/Brand');
const { uploadImage } = require('../utils/uploader');

const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

/**
 * @desc    Get all brands
 * @route   GET /api/brands
 * @access  Public
 */
const getBrands = async (req, res) => {
  try {
    const brands = await Brand.find({}).sort({ name: 1 });
    res.status(200).json({ success: true, count: brands.length, data: brands });
  } catch (error) {
    console.error('Error fetching brands:', error);
    res.status(500).json({ success: false, message: 'Server error fetching brands' });
  }
};

/**
 * @desc    Create new brand
 * @route   POST /api/brands
 * @access  Private/Admin
 */
const createBrand = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Brand name is required' });
    }

    const slug = slugify(name);
    const existingBrand = await Brand.findOne({ slug });
    if (existingBrand) {
      return res.status(400).json({ success: false, message: 'Brand with similar name already exists' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Brand logo is required' });
    }

    const logoUrl = await uploadImage(req.file);

    const brand = await Brand.create({
      name,
      slug,
      logo: logoUrl
    });

    res.status(201).json({ success: true, data: brand });
  } catch (error) {
    console.error('Error creating brand:', error);
    res.status(500).json({ success: false, message: error.message || 'Server error creating brand' });
  }
};

module.exports = {
  getBrands,
  createBrand
};
