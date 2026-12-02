const db = require('./database');

const services = [
  {
    name: 'Knotless Braids',
    duration: 180,
    price: 65000
  },
  {
    name: 'Cornrows',
    duration: 90,
    price: 30000
  },
  {
    name: 'Box Braids',
    duration: 240,
    price: 75000
  },
  {
    name: 'Hair Wash & Blow Dry',
    duration: 60,
    price: 18000
  },
  {
    name: 'Natural Hair Styling',
    duration: 90,
    price: 25000
  }
];

const insertService = db.prepare(`
  INSERT INTO services (name, duration_minutes, price_cents)
  VALUES (@name, @duration, @price)
`);

const insertMany = db.transaction((services) => {
  for (const service of services) {
    const existing = db.prepare(
      'SELECT id FROM services WHERE name = ?'
    ).get(service.name);

    if (!existing) {
      insertService.run(service);
    }
  }
});

insertMany(services);

console.log('Salon services added successfully.');

db.close();