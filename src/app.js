const express = require('express');

const app = express();

const serviceRoutes = require('./routes/serviceRoutes');
const availabilityRoutes = require('./routes/availabilityRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

app.use(express.json());
app.use('/services', serviceRoutes);
app.use('/availability', availabilityRoutes);
app.use('/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to SlayFirst API'
  });
});

module.exports = app;