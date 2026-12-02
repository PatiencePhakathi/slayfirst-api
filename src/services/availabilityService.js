const bookingModel = require('../models/bookingModel');
const operatingHours = require('../utils/operatingHours');

// Convert HH:MM into minutes after midnight
function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

// Convert minutes after midnight into HH:MM
function minutesToTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// Calculate available appointment slots
function getAvailableSlots(date, durationMinutes) {
  const selectedDate = new Date(`${date}T00:00:00`);
  const dayOfWeek = selectedDate.getDay();

  const hours = operatingHours.getOperatingHours(dayOfWeek);

  // Check whether the salon is open
  if (!hours) {
    return [];
  }

  const openingTime = timeToMinutes(hours.open);
  const closingTime = timeToMinutes(hours.close);

  // Get existing confirmed bookings
  const bookings = bookingModel.getBookingsByDate(date);

  const now = new Date();
  const availableSlots = [];

  // Generate appointment times every 30 minutes
  for (
    let start = openingTime;
    start + durationMinutes <= closingTime;
    start += 30
  ) {
    const end = start + durationMinutes;

    const startTime = minutesToTime(start);
    const endTime = minutesToTime(end);

    const appointmentDateTime = new Date(`${date}T${startTime}:00`);

    // Skip appointment times that have already passed
    if (appointmentDateTime <= now) {
      continue;
    }

    // Check whether this appointment overlaps an existing booking
    const hasConflict = bookings.some((booking) => {
      const bookingStart = timeToMinutes(booking.time);
      const bookingEnd = bookingStart + booking.durationMinutes;

      return start < bookingEnd && end > bookingStart;
    });

    if (!hasConflict) {
      availableSlots.push({
        startTime,
        endTime
      });
    }
  }

  return availableSlots;
}

module.exports = {
  getAvailableSlots
};