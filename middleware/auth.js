const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// Validates the Bearer token and attaches the user to req.user
exports.protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    throw new AppError('Not authorized: token missing', 401);
  }
  const token = header.split(' ')[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw err; // JsonWebTokenError / TokenExpiredError handled globally -> 401
  }

  const user = await User.findById(decoded.id);
  if (!user) throw new AppError('Not authorized: user no longer exists', 401);

  req.user = user;
  next();
});
