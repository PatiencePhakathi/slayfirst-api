const request = require('supertest');
const app = require('../src/app');
const db = require('../src/database/database');

// A future Monday when the salon is open
const bookingDate = '2099-01-05';
const nextBookingDate = '2099-01-06';

// Prepare a clean test database before every test
beforeEach(() => {
  // Clear old test data
  db.prepare('DELETE FROM bookings').run();
  db.prepare('DELETE FROM services').run();

  // Add a fresh test service
  db.prepare(`
    INSERT INTO services (
      id,
      name,
      duration_minutes,
      price_cents
    )
    VALUES (?, ?, ?, ?)
  `).run(1, 'Test Braids', 90, 30000);
});

// Close the database after all tests
afterAll(() => {
  db.close();
});

describe('SlayFirst Booking API', () => {

  test('GET /services should return salon services', async () => {
    const response = await request(app).get('/services');

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
  });

  test('POST /bookings should create a booking', async () => {
    const response = await request(app)
      .post('/bookings')
      .send({
        customerName: 'Test Customer',
        serviceId: 1,
        date: bookingDate,
        time: '10:00'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.customerName).toBe('Test Customer');
    expect(response.body.data.serviceId).toBe(1);
    expect(response.body.data.date).toBe(bookingDate);
    expect(response.body.data.time).toBe('10:00');
  });

  test('POST /bookings should reject an overlapping booking', async () => {
    // Create the first booking
    await request(app)
      .post('/bookings')
      .send({
        customerName: 'First Customer',
        serviceId: 1,
        date: bookingDate,
        time: '10:00'
      });

    // Try to book an overlapping time
    const response = await request(app)
      .post('/bookings')
      .send({
        customerName: 'Second Customer',
        serviceId: 1,
        date: bookingDate,
        time: '10:30'
      });

    expect(response.statusCode).toBe(409);
    expect(response.body.success).toBe(false);
    expect(response.body.error).toBe('This time slot is already booked.');
  });

  test('POST /bookings should reject a past booking', async () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const pastDate = `${yesterday.getFullYear()}-${String(
    yesterday.getMonth() + 1
  ).padStart(2, '0')}-${String(
    yesterday.getDate()
  ).padStart(2, '0')}`;

  const response = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Past Customer',
      serviceId: 1,
      date: pastDate,
      time: '10:00'
    });

  expect(response.statusCode).toBe(400);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBe('Bookings cannot be made in the past.');
});

test('GET /bookings should return bookings for a date', async () => {
  await request(app)
    .post('/bookings')
    .send({
      customerName: 'Booking Customer',
      serviceId: 1,
      date: bookingDate,
      time: '10:00'
    });

  const response = await request(app)
    .get(`/bookings?date=${bookingDate}`);

  expect(response.statusCode).toBe(200);
  expect(response.body.success).toBe(true);
  expect(response.body.count).toBe(1);
  expect(response.body.data[0].customerName).toBe('Booking Customer');
  expect(response.body.data[0].date).toBe(bookingDate);
});

test('PUT /bookings/:id should reschedule a booking', async () => {
  const createResponse = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Reschedule Customer',
      serviceId: 1,
      date: bookingDate,
      time: '10:00'
    });

  const bookingId = createResponse.body.data.id;

  const response = await request(app)
    .put(`/bookings/${bookingId}`)
    .send({
      date: nextBookingDate,
      time: '11:00'
    });

  expect(response.statusCode).toBe(200);
  expect(response.body.success).toBe(true);
  expect(response.body.data.id).toBe(bookingId);
  expect(response.body.data.date).toBe(nextBookingDate);
  expect(response.body.data.time).toBe('11:00');
});

test('DELETE /bookings/:id should cancel a booking', async () => {
  const createResponse = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Cancel Customer',
      serviceId: 1,
      date: bookingDate,
      time: '10:00'
    });

  const bookingId = createResponse.body.data.id;

  const response = await request(app)
    .delete(`/bookings/${bookingId}`);

  expect(response.statusCode).toBe(200);
  expect(response.body.success).toBe(true);
  expect(response.body.data.id).toBe(bookingId);
  expect(response.body.data.status).toBe('CANCELLED');
});

  test('GET /availability should return available slots', async () => {
    const response = await request(app)
      .get(`/availability?date=${bookingDate}&serviceId=1`);

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.date).toBe(bookingDate);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

 test('POST /bookings should reject a missing customer name', async () => {
  const response = await request(app)
    .post('/bookings')
    .send({
      serviceId: 1,
      date: bookingDate,
      time: '10:00'
    });

  expect(response.statusCode).toBe(400);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBe('Please provide a valid customer name.');
});

test('POST /bookings should reject a non-existent service', async () => {
  const response = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Test Customer',
      serviceId: 999,
      date: bookingDate,
      time: '10:00'
    });

  expect(response.statusCode).toBe(404);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBe('Service not found.');
});

test('POST /bookings should reject bookings outside operating hours', async () => {
  const response = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Test Customer',
      serviceId: 1,
      date: bookingDate,
      time: '16:00'
    });

  expect(response.statusCode).toBe(400);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBe(
    'The booking must fit within the salon operating hours.'
  );
});

test('PUT /bookings/:id should reject rescheduling into an occupied time slot', async () => {
  const firstBooking = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Customer One',
      serviceId: 1,
      date: bookingDate,
      time: '10:00'
    });

  const secondBooking = await request(app)
    .post('/bookings')
    .send({
      customerName: 'Customer Two',
      serviceId: 1,
      date: bookingDate,
      time: '12:00'
    });

  expect(firstBooking.statusCode).toBe(201);
  expect(secondBooking.statusCode).toBe(201);

  const response = await request(app)
    .put(`/bookings/${secondBooking.body.data.id}`)
    .send({
      date: bookingDate,
      time: '10:30'
    });

  expect(response.statusCode).toBe(409);
  expect(response.body.success).toBe(false);
  expect(response.body.error).toBe('This time slot is already booked.');
});

});