const AppError = require('../utils/AppError');

// Usage: authorize('admin')
exports.authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError('Forbidden: admin access required', 403));
  }
  next();
};
