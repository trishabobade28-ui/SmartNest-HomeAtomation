const Product = require('../models/Product');
const Category = require('../models/Category');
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
 * @desc    Get all products (with optional filtering and search)
 * @route   GET /api/products
 * @access  Public
 */
const getProducts = async (req, res) => {
  try {
    const { category, brand, search, isActive, sort } = req.query;
    let query = {};

    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    // Filter by Category (accepts slug or ID)
    if (category) {
      let catDoc = await Category.findOne({
        $or: [{ _id: category.match(/^[0-9a-fA-F]{24}$/) ? category : null }, { slug: category }]
      });
      if (catDoc) {
        query.category = catDoc._id;
      } else {
        // Return empty results if category specified but not found
        return res.status(200).json({ success: true, count: 0, data: [] });
      }
    }

    // Filter by Brand (accepts slug or ID)
    if (brand) {
      let brandDoc = await Brand.findOne({
        $or: [{ _id: brand.match(/^[0-9a-fA-F]{24}$/) ? brand : null }, { slug: brand }]
      });
      if (brandDoc) {
        query.brand = brandDoc._id;
      } else {
        // Return empty results if brand specified but not found
        return res.status(200).json({ success: true, count: 0, data: [] });
      }
    }

    // Full text/regex search on name, description, tags
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    let sortObj = { createdAt: -1 };
    if (sort === 'price_asc') {
      sortObj = { price: 1 };
    } else if (sort === 'price_desc') {
      sortObj = { price: -1 };
    }

    const products = await Product.find(query)
      .populate('category', 'name slug')
      .populate('brand', 'name slug logo')
      .sort(sortObj);

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Server error fetching products' });
  }
};

/**
 * @desc    Get single product by slug
 * @route   GET /api/products/:slug
 * @access  Public
 */
const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await Product.findOne({ slug })
      .populate('category', 'name slug image')
      .populate('brand', 'name slug logo');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ success: false, message: 'Server error fetching product' });
  }
};

/**
 * @desc    Create new product (Admin only)
 * @route   POST /api/products
 * @access  Private/Admin
 */
const createProduct = async (req, res) => {
  try {
    let {
      name,
      sku,
      description,
      category,
      brand,
      image,
      specifications,
      tags,
      isActive,
      price,
      availabilityStatus,
      features
    } = req.body;

    if (!name || !sku || !description || !category || !brand || !image) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields (name, sku, description, category, brand, image URL)' });
    }

    // Check unique SKU
    const existingSku = await Product.findOne({ sku });
    if (existingSku) {
      return res.status(400).json({ success: false, message: `SKU ${sku} already exists` });
    }

    // Auto-generate unique slug
    const slug = slugify(name);
    const existingSlug = await Product.findOne({ slug });
    if (existingSlug) {
      return res.status(400).json({ success: false, message: 'A product with a similar name already exists' });
    }

    // Handle specifications and tags if stringified JSON
    if (typeof specifications === 'string') {
      try {
        specifications = JSON.parse(specifications);
      } catch (e) {
        specifications = [];
      }
    }
    if (typeof tags === 'string') {
      try {
        tags = JSON.parse(tags);
      } catch (e) {
        tags = tags.split(',').map(t => t.trim());
      }
    }
    if (typeof features === 'string') {
      try {
        features = JSON.parse(features);
      } catch (e) {
        features = features.split(',').map(f => f.trim()).filter(Boolean);
      }
    }

    const product = await Product.create({
      name,
      slug,
      sku,
      description,
      image,
      category,
      brand,
      price: Number(price) || 0,
      availabilityStatus: availabilityStatus || 'In Stock',
      features: features || [],
      specifications: specifications || [],
      tags: tags || [],
      isActive: isActive === undefined ? true : isActive === 'true' || isActive === true
    });

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ success: false, message: error.message || 'Server error creating product' });
  }
};

/**
 * @desc    Update product (Admin only)
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    let product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let {
      name,
      sku,
      description,
      category,
      brand,
      image,
      specifications,
      tags,
      isActive,
      price,
      availabilityStatus,
      features
    } = req.body;

    // Check unique SKU if changed
    if (sku && sku !== product.sku) {
      const existingSku = await Product.findOne({ sku });
      if (existingSku) {
        return res.status(400).json({ success: false, message: `SKU ${sku} already exists` });
      }
    }

    // Auto-generate slug if name changed
    if (name && name !== product.name) {
      product.name = name;
      product.slug = slugify(name);
    }

    if (sku) product.sku = sku;
    if (description) product.description = description;
    if (category) product.category = category;
    if (brand) product.brand = brand;
    if (isActive !== undefined) product.isActive = isActive === 'true' || isActive === true;
    if (price !== undefined) product.price = Number(price) || 0;
    if (availabilityStatus !== undefined) product.availabilityStatus = availabilityStatus;

    if (features !== undefined) {
      if (typeof features === 'string') {
        try {
          product.features = JSON.parse(features);
        } catch (e) {
          product.features = features.split(',').map(f => f.trim()).filter(Boolean);
        }
      } else {
        product.features = features;
      }
    }

    // Handle specifications and tags
    if (specifications) {
      if (typeof specifications === 'string') {
        try {
          product.specifications = JSON.parse(specifications);
        } catch (e) {
          // Keep old
        }
      } else {
        product.specifications = specifications;
      }
    }

    if (tags) {
      if (typeof tags === 'string') {
        try {
          product.tags = JSON.parse(tags);
        } catch (e) {
          product.tags = tags.split(',').map(t => t.trim());
        }
      } else {
        product.tags = tags;
      }
    }

    if (image) {
      product.image = image;
    }

    await product.save();

    const updatedProduct = await Product.findById(id)
      .populate('category', 'name slug')
      .populate('brand', 'name slug');

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ success: false, message: error.message || 'Server error updating product' });
  }
};

/**
 * @desc    Delete product (Admin only)
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ success: false, message: 'Server error deleting product' });
  }
};

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct
};
