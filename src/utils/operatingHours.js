const operatingHours = {
  0: null, // Sunday - Closed
  1: { open: '09:00', close: '17:00' }, // Monday
  2: { open: '09:00', close: '17:00' }, // Tuesday
  3: { open: '09:00', close: '17:00' }, // Wednesday
  4: { open: '09:00', close: '17:00' }, // Thursday
  5: { open: '09:00', close: '17:00' }, // Friday
  6: { open: '09:00', close: '15:00' }  // Saturday
};

function getOperatingHours(dayOfWeek) {
  return operatingHours[dayOfWeek] || null;
}

module.exports = {
  getOperatingHours
};