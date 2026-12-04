
const express = require('express');
const path = require('path');

const app = express();

// Swagger configuration
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../config/swagger');

// Middleware
app.use(express.json());

// Swagger API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Serve the HTML frontend from the public folder
app.use(express.static(path.join(__dirname, '../public')));

// Import API routes
const serviceRoutes = require('./routes/serviceRoutes');
const availabilityRoutes = require('./routes/availabilityRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

// Register API routes
app.use('/services', serviceRoutes);
app.use('/availability', availabilityRoutes);
app.use('/bookings', bookingRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to SlayFirst API'
  });
});

module.exports = app;
