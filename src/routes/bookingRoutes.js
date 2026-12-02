
const express = require('express');
const router = express.Router();

const bookingController = require('../controllers/bookingController');

// Creates a new booking
router.post('/', bookingController.createBooking);
// Reschedules an existing booking
router.put('/:id', bookingController.rescheduleBooking);
// Cancels an existing booking
router.delete('/:id', bookingController.cancelBooking);

// Views bookings by date
router.get('/', bookingController.getBookings);

module.exports = router;
