const router = require('express').Router();
const { createOrder, getMyOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders); // must be declared before any /:id GET
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);

module.exports = router;
