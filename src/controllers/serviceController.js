const serviceModel = require('../models/serviceModel');

// Handle requests to retrieve all services
function getServices(req, res) {
  try {
    const services = serviceModel.getAllServices();

    const formattedServices = services.map((service) => ({
      ...service,
      price: service.priceCents / 100
    }));

    res.status(200).json({
      success: true,
      count: formattedServices.length,
      data: formattedServices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Unable to retrieve services.'
    });
  }
}

module.exports = {
  getServices
};