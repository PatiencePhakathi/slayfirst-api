const express = require('express');
const router = express.Router();

const availabilityController = require('../controllers/availabilityController');

// GET /availability - Check available appointment slots
router.get('/', availabilityController.getAvailability);

module.exports = router;