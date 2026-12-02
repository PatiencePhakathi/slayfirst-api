const db = require('../database/database');

// Get all bookings for a specific date
function getBookingsByDate(date) {
  return db.prepare(`
    SELECT
      id,
      customer_name AS customerName,
      service_id AS serviceId,
      date,
      time,
      duration_minutes AS durationMinutes,
      status
    FROM bookings
    WHERE date = ?
      AND status = 'CONFIRMED'
    ORDER BY time ASC
  `).all(date);
}

// Find a booking using its ID
function getBookingById(id) {
  return db.prepare(`
    SELECT
      id,
      customer_name AS customerName,
      service_id AS serviceId,
      date,
      time,
      duration_minutes AS durationMinutes,
      status
    FROM bookings
    WHERE id = ?
  `).get(id);
}

function createBooking(bookingData) {
  const result = db.prepare(`
    INSERT INTO bookings (
      customer_name,
      service_id,
      date,
      time,
      duration_minutes,
      status
    )
    VALUES (?, ?, ?, ?, ?, 'CONFIRMED')
  `).run(
    bookingData.customerName,
    bookingData.serviceId,
    bookingData.date,
    bookingData.time,
    bookingData.durationMinutes
  );

  return getBookingById(result.lastInsertRowid);
}

function updateBooking(id, bookingData) {
  db.prepare(`
    UPDATE bookings
    SET
      date = ?,
      time = ?,
      duration_minutes = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    bookingData.date,
    bookingData.time,
    bookingData.durationMinutes,
    id
  );

  return getBookingById(id);
}

function cancelBooking(id) {
  db.prepare(`
    UPDATE bookings
    SET
      status = 'CANCELLED',
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(id);

  return getBookingById(id);
}

module.exports = {
  getBookingsByDate,
  getBookingById,
  createBooking,
  updateBooking,
  cancelBooking
};