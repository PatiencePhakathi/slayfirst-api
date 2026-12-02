
const bookingModel = require('../models/bookingModel');
const serviceModel = require('../models/serviceModel');
const operatingHours = require('../utils/operatingHours');

function createBooking(bookingData) {
  const {
    customerName,
    serviceId,
    date,
    time
  } = bookingData;

  // 1. Validate customer name
  if (
    typeof customerName !== 'string' ||
    customerName.trim().length < 2
  ) {
    return {
      success: false,
      statusCode: 400,
      error: 'Please provide a valid customer name.'
    };
  }

  // 2. Validate service ID
  if (!Number.isInteger(serviceId) || serviceId < 1) {
    return {
      success: false,
      statusCode: 400,
      error: 'Please provide a valid service ID.'
    };
  }

  // 3. Check that the service exists
  const service = serviceModel.getServiceById(serviceId);

  if (!service) {
    return {
      success: false,
      statusCode: 404,
      error: 'Service not found.'
    };
  }

  // 4. Validate date format
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return {
      success: false,
      statusCode: 400,
      error: 'Date must use YYYY-MM-DD format.'
    };
  }

  // 5. Validate time format
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return {
      success: false,
      statusCode: 400,
      error: 'Time must use HH:MM format.'
    };
  }

  // 6. Check that the date exists
  const [year, month, day] = date.split('-').map(Number);
  const selectedDate = new Date(year, month - 1, day);

  if (
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    return {
      success: false,
      statusCode: 400,
      error: 'Please provide a valid calendar date.'
    };
  }

  // 7. Reject past appointments
  const appointmentDateTime = new Date(`${date}T${time}:00`);

  if (appointmentDateTime <= new Date()) {
    return {
      success: false,
      statusCode: 400,
      error: 'Bookings cannot be made in the past.'
    };
  }

  // 8. Check salon operating hours
  const hours = operatingHours.getOperatingHours(selectedDate.getDay());

  if (!hours) {
    return {
      success: false,
      statusCode: 400,
      error: 'The salon is closed on this day.'
    };
  }

  const [bookingHour, bookingMinute] = time.split(':').map(Number);
  const bookingStart = bookingHour * 60 + bookingMinute;
  const bookingEnd = bookingStart + service.durationMinutes;

  const [openingHour, openingMinute] = hours.open.split(':').map(Number);
  const openingTime = openingHour * 60 + openingMinute;

  const [closingHour, closingMinute] = hours.close.split(':').map(Number);
  const closingTime = closingHour * 60 + closingMinute;

  if (bookingStart < openingTime || bookingEnd > closingTime) {
    return {
      success: false,
      statusCode: 400,
      error: 'The booking must fit within the salon operating hours.'
    };
  }

  // 9. Check for overlapping bookings
  const existingBookings = bookingModel.getBookingsByDate(date);

  const hasConflict = existingBookings.some((booking) => {
    const [existingHour, existingMinute] = booking.time.split(':').map(Number);
    const existingStart = existingHour * 60 + existingMinute;
    const existingEnd = existingStart + booking.durationMinutes;

    return bookingStart < existingEnd && bookingEnd > existingStart;
  });

  if (hasConflict) {
    return {
      success: false,
      statusCode: 409,
      error: 'This time slot is already booked.'
    };
  }

  // 10. Save the booking
  const savedBooking = bookingModel.createBooking({
    customerName: customerName.trim(),
    serviceId,
    date,
    time,
    durationMinutes: service.durationMinutes
  });

  return {
    success: true,
    statusCode: 201,
    data: savedBooking
  };
}


function rescheduleBooking(id, bookingData) {
  // 1. Check that the booking exists
  const existingBooking = bookingModel.getBookingById(id);

  if (!existingBooking || existingBooking.status !== 'CONFIRMED') {
    return {
      success: false,
      statusCode: 404,
      error: 'Booking not found.'
    };
  }

  const { date, time } = bookingData;

  // 2. Validate date format
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return {
      success: false,
      statusCode: 400,
      error: 'Date must use YYYY-MM-DD format.'
    };
  }

  // 3. Validate time format
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return {
      success: false,
      statusCode: 400,
      error: 'Time must use HH:MM format.'
    };
  }

  // 4. Check that the date exists
  const [year, month, day] = date.split('-').map(Number);
  const selectedDate = new Date(year, month - 1, day);

  if (
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    return {
      success: false,
      statusCode: 400,
      error: 'Please provide a valid calendar date.'
    };
  }

  // 5. Reject past appointments
  const appointmentDateTime = new Date(`${date}T${time}:00`);

  if (appointmentDateTime <= new Date()) {
    return {
      success: false,
      statusCode: 400,
      error: 'Bookings cannot be made in the past.'
    };
  }

  // 6. Check salon operating hours
  const hours = operatingHours.getOperatingHours(selectedDate.getDay());

  if (!hours) {
    return {
      success: false,
      statusCode: 400,
      error: 'The salon is closed on this day.'
    };
  }

  const [startHour, startMinute] = time.split(':').map(Number);
  const bookingStart = startHour * 60 + startMinute;
  const bookingEnd = bookingStart + existingBooking.durationMinutes;

  const [openHour, openMinute] = hours.open.split(':').map(Number);
  const openingTime = openHour * 60 + openMinute;

  const [closeHour, closeMinute] = hours.close.split(':').map(Number);
  const closingTime = closeHour * 60 + closeMinute;

  if (bookingStart < openingTime || bookingEnd > closingTime) {
    return {
      success: false,
      statusCode: 400,
      error: 'The booking must fit within the salon operating hours.'
    };
  }

  // 7. Check for overlapping bookings, excluding this booking
  const existingBookings = bookingModel.getBookingsByDate(date);

  const hasConflict = existingBookings.some((booking) => {
    if (booking.id === Number(id)) return false;

    const [hour, minute] = booking.time.split(':').map(Number);
    const existingStart = hour * 60 + minute;
    const existingEnd = existingStart + booking.durationMinutes;

    return bookingStart < existingEnd && bookingEnd > existingStart;
  });

  if (hasConflict) {
    return {
      success: false,
      statusCode: 409,
      error: 'This time slot is already booked.'
    };
  }

  // 8. Update the existing booking
  const updatedBooking = bookingModel.updateBooking(id, {
    date,
    time,
    durationMinutes: existingBooking.durationMinutes
  });

  return {
    success: true,
    statusCode: 200,
    data: updatedBooking
  };
}
    
function cancelBooking(id) {
  // 1. Check whether the booking exists
  const existingBooking = bookingModel.getBookingById(id);

  if (!existingBooking || existingBooking.status !== 'CONFIRMED') {
    return {
      success: false,
      statusCode: 404,
      error: 'Booking not found.'
    };
  }

  // 2. Cancel the booking
  const cancelledBooking = bookingModel.cancelBooking(id);

  return {
    success: true,
    statusCode: 200,
    data: cancelledBooking
  };
}
    
module.exports = {
  createBooking,
  rescheduleBooking,
  cancelBooking
};
