const db = require('../database/database');

// Get all salon services
function getAllServices() {
  return db.prepare(`
    SELECT
      id,
      name,
      duration_minutes AS durationMinutes,
      price_cents AS priceCents
    FROM services
    ORDER BY id ASC
  `).all();
}

// Get one service by its ID
function getServiceById(id) {
  return db.prepare(`
    SELECT
      id,
      name,
      duration_minutes AS durationMinutes,
      price_cents AS priceCents
    FROM services
    WHERE id = ?
  `).get(id);
}

module.exports = {
  getAllServices,
  getServiceById
};