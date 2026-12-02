const availabilityService = require('../services/availabilityService');
const serviceModel = require('../models/serviceModel');

function getAvailability(req, res) {
  try {
    const { date, serviceId } = req.query;

    // Check that a date was provided
    if (!date) {
      return res.status(400).json({
        success: false,
        error: 'A booking date is required.'
      });
    }

    // Validate the date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        error: 'Date must use YYYY-MM-DD format.'
      });
    }

    // Check that the date is a real calendar date
    const [year, month, day] = date.split('-').map(Number);

    const selectedDate = new Date(year, month - 1, day);

    if (
      selectedDate.getFullYear() !== year ||
      selectedDate.getMonth() !== month - 1 ||
      selectedDate.getDate() !== day
    ) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid calendar date.'
      });
    }

    // Default duration when no service is selected
    let durationMinutes = 30;

    // Validate selected service
    if (serviceId !== undefined) {
      if (!/^[1-9]\d*$/.test(serviceId)) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a valid service ID.'
        });
      }

      const service = serviceModel.getServiceById(Number(serviceId));

      if (!service) {
        return res.status(404).json({
          success: false,
          error: 'Service not found.'
        });
      }

      durationMinutes = service.durationMinutes;
    }

    // Calculate available appointment slots
    const slots = availabilityService.getAvailableSlots(
      date,
      durationMinutes
    );

    return res.status(200).json({
      success: true,
      date,
      durationMinutes,
      count: slots.length,
      data: slots
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Unable to retrieve availability.'
    });
  }
}

module.exports = {
  getAvailability
};