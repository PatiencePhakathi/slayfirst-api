
const express = require('express');
const router = express.Router();

const serviceController = require('../controllers/serviceController');

/**
 * @swagger
 * tags:
 *   name: Services
 *   description: Salon service management
 */

/**
 * @swagger
 * /services:
 *   get:
 *     summary: Retrieve all salon services
 *     tags: [Services]
 *     responses:
 *       200:
 *         description: Salon services retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       500:
 *         description: Internal server error
 */
router.get('/', serviceController.getServices);

module.exports = router;
