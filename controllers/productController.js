const Product = require('../models/Product');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/products?category=&maxPrice=
exports.getProducts = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) {
    // case-insensitive exact match
    filter.category = new RegExp(`^${req.query.category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
  }
  if (req.query.maxPrice !== undefined) {
    const max = Number(req.query.maxPrice);
    if (Number.isNaN(max)) throw new AppError('maxPrice must be a number', 400);
    filter.price = { $lte: max };
  }
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: products.length, data: products });
});

// GET /api/products/:id
exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new AppError('Product not found', 404);
  res.json({ success: true, data: product });
});

// POST /api/products (admin)
exports.createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock, image } = req.body;
  const product = await Product.create({ name, description, price, category, stock, image });
  res.status(201).json({ success: true, data: product });
});

// PUT /api/products/:id (admin)
exports.updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock, image } = req.body;
  const updates = Object.fromEntries(
    Object.entries({ name, description, price, category, stock, image }).filter(([, v]) => v !== undefined)
  );
  const product = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!product) throw new AppError('Product not found', 404);
  res.json({ success: true, data: product });
});

// DELETE /api/products/:id (admin)
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw new AppError('Product not found', 404);
  res.json({ success: true, message: 'Product deleted' });
});
