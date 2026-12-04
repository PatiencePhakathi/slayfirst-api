
const express = require('express');
const router = express.Router();

const availabilityController = require('../controllers/availabilityController');

/**
 * @swagger
 * tags:
 *   name: Availability
 *   description: Appointment availability management
 */

/**
 * @swagger
 * /availability:
 *   get:
 *     summary: Check available appointment slots
 *     tags: [Availability]
 *     parameters:
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *         description: Date to check appointment availability
 *         example: '2026-12-10'
 *     responses:
 *       200:
 *         description: Available appointment slots retrieved successfully
 *       400:
 *         description: Invalid or missing date
 */
router.get('/', availabilityController.getAvailability);

module.exports = router;
