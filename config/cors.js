const AppError = require('../utils/AppError');

const allowedOrigins = [
  'http://localhost:5173',
  ...(process.env.CLIENT_URLS || '')
    .split(',')
    .map((u) => u.trim().replace(/\/$/, ''))
    .filter(Boolean),
];

module.exports = {
  origin(origin, callback) {
    // Allow non-browser clients (Postman, curl) which send no Origin header
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new AppError(`CORS: origin ${origin} not allowed`, 403));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
