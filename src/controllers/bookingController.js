
const bookingService = require('../services/bookingService');
const bookingModel = require('../models/bookingModel');

function createBooking(req, res) {
  try {
    const result = bookingService.createBooking(req.body);

    return res.status(result.statusCode).json({
      success: result.success,
      ...(result.error
        ? { error: result.error }
        : { data: result.data })
    });

  } catch (error) {
    console.error('Booking creation error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Unable to create booking.'
    });
  }
}

function getBookings(req, res) {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        error: 'A booking date is required.'
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        error: 'Date must use YYYY-MM-DD format.'
      });
    }

    const bookings = bookingModel.getBookingsByDate(date);

    return res.status(200).json({
      success: true,
      date,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    console.error('Retrieve bookings error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Unable to retrieve bookings.'
    });
  }
}

function rescheduleBooking(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid booking ID.'
      });
    }

    const result = bookingService.rescheduleBooking(id, req.body);

    return res.status(result.statusCode).json({
      success: result.success,
      ...(result.error ? { error: result.error } : { data: result.data })
    });

  } catch (error) {
    console.error('Reschedule booking error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Unable to reschedule booking.'
    });
  }
}

function cancelBooking(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid booking ID.'
      });
    }

    const result = bookingService.cancelBooking(id);

    return res.status(result.statusCode).json({
      success: result.success,
      ...(result.error ? { error: result.error } : { data: result.data })
    });

  } catch (error) {
    console.error('Cancel booking error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Unable to cancel booking.'
    });
  }
}

module.exports = {
  createBooking,
  getBookings,
  rescheduleBooking,
  cancelBooking
};