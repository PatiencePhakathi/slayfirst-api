
const express = require('express');
const router = express.Router();

const bookingController = require('../controllers/bookingController');

/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: Salon booking management
 */

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create a new booking
 *     tags: [Bookings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customerName
 *               - serviceId
 *               - date
 *               - time
 *             properties:
 *               customerName:
 *                 type: string
 *                 example: Jane Doe
 *               serviceId:
 *                 type: integer
 *                 example: 1
 *               date:
 *                 type: string
 *                 format: date
 *                 example: '2026-12-10'
 *               time:
 *                 type: string
 *                 example: '10:00'
 *     responses:
 *       201:
 *         description: Booking created successfully
 *       400:
 *         description: Invalid booking details or unavailable slot
 */
router.post('/', bookingController.createBooking);

/**
 * @swagger
 * /bookings/{id}:
 *   put:
 *     summary: Reschedule an existing booking
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Booking ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - date
 *               - time
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *                 example: '2026-12-08'
 *               time:
 *                 type: string
 *                 example: '14:00'
 *     responses:
 *       200:
 *         description: Booking rescheduled successfully
 *       400:
 *         description: Invalid date, time or unavailable slot
 *       404:
 *         description: Booking not found
 */
router.put('/:id', bookingController.rescheduleBooking);

/**
 * @swagger
 * /bookings/{id}:
 *   delete:
 *     summary: Cancel an existing booking
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Booking ID
 *     responses:
 *       200:
 *         description: Booking cancelled successfully
 *       404:
 *         description: Booking not found
 */
router.delete('/:id', bookingController.cancelBooking);

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Retrieve bookings by date
 *     tags: [Bookings]
 *     parameters:
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *         description: Date to retrieve bookings for
 *         example: '2026-12-10'
 *     responses:
 *       200:
 *         description: Bookings retrieved successfully
 */
router.get('/', bookingController.getBookings);

module.exports = router;
