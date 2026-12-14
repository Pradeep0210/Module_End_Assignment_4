const express = require('express');
const cors = require('cors');
const corsOptions = require('./config/cors');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors(corsOptions));
app.use(express.json());

app.get('/', (req, res) => res.json({ success: true, message: 'Shop API is running' }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
