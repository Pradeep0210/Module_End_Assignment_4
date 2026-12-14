const Order = require('../models/Order');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/orders (authenticated)
exports.createOrder = asyncHandler(async (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    throw new AppError('items must be a non-empty array', 400);
  }
  // totalAmount is computed server-side so clients can't tamper with it
  const totalAmount = items.reduce(
    (sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0),
    0
  );
  const order = await Order.create({ userId: req.user._id, items, totalAmount });
  res.status(201).json({ success: true, data: order });
});

// GET /api/orders/my
exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ userId: req.user._id })
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });
  res.json({ success: true, count: orders.length, data: orders });
});

// PUT /api/orders/:id/status (admin)
exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowed = Order.schema.path('status').enumValues;
  if (!allowed.includes(status)) {
    throw new AppError(`status must be one of: ${allowed.join(', ')}`, 400);
  }
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  ).populate('userId', 'name email');
  if (!order) throw new AppError('Order not found', 404);
  res.json({ success: true, data: order });
});
