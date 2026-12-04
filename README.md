# SlayFirst — Salon Appointment Booking API

**You booked. We keep your spot.**

SlayFirst is a RESTful appointment booking and management API developed for a hair and beauty salon. It provides a structured way to manage salon services, appointment availability and customer bookings.

The project addresses a common challenge faced by small businesses: managing appointments manually through platforms such as WhatsApp, which can lead to scheduling conflicts, double bookings and administrative difficulties.

## Project Objectives

- Allow customers to view available salon services.
- Check available appointment slots based on service duration.
- Create and manage customer appointments.
- Reschedule existing appointments.
- Cancel appointments.
- Prevent overlapping and invalid bookings.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| SQLite | Relational database |
| JavaScript | Backend programming language |
| Jest | Automated testing |
| Supertest | API endpoint testing |
| Git & GitHub | Version control |

## Features

### 1. Salon Services
Retrieve available salon services, their durations and prices.

### 2. Appointment Availability
Calculate available appointment slots based on:
- Salon operating hours.
- Selected service duration.
- Existing confirmed bookings.
- Past dates and appointment times.

### 3. Appointment Booking
Create appointments with customer details, selected services, dates and times.

### 4. Booking Management
- View bookings by date.
- Reschedule existing appointments.
- Cancel appointments.

### 5. Booking Validation
The API validates booking information and prevents:
- Double bookings and overlapping appointments.
- Bookings in the past.
- Invalid service selections.
- Appointments outside operating hours.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/services` | Retrieve salon services |
| GET | `/availability?date=YYYY-MM-DD` | Retrieve available slots |
| POST | `/bookings` | Create a booking |
| GET | `/bookings?date=YYYY-MM-DD` | View bookings by date |
| PUT | `/bookings/:id` | Reschedule a booking |
| DELETE | `/bookings/:id` | Cancel a booking |

### Example: Create a Booking

**Request**

`POST /bookings`

```json
{
  "customerName": "Sarah Mokoena",
  "serviceId": 2,
  "date": "2026-12-05",
  "time": "09:00"
}
```

**Example successful response**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "customerName": "Sarah Mokoena",
    "serviceId": 2,
    "date": "2026-12-05",
    "time": "09:00",
    "durationMinutes": 90,
    "status": "CONFIRMED"
  }
}
```

*The booking ID and returned data depend on the database state.*

## Salon Operating Hours

| Day | Operating Hours |
|---|---|
| Monday – Friday | 09:00 – 17:00 |
| Saturday | 09:00 – 15:00 |
| Sunday | Closed |

## Project Structure

```text
slayfirst-api/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── database/
│   ├── middleware/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── booking.test.js
│
├── docs/
│
├── data/
│   └── .gitkeep
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/PatiencePhakathi/slayfirst-api.git
```

### 2. Navigate into the project

```bash
cd slayfirst-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Initialise the salon services

```bash
node src/database/seed.js
```

This creates the initial salon service records in the local SQLite database.

### 5. Start the API

```bash
npm start
```

The API runs at:

`http://localhost:3000`

### 6. Test the API

Open another terminal and run:

```bash
npm test
```

## Automated Testing

The project uses Jest and Supertest to test API functionality.

The automated test suite currently covers:

- Retrieving salon services.
- Creating bookings.
- Rejecting overlapping appointments.
- Rejecting bookings in the past.
- Viewing bookings by date.
- Rescheduling appointments.
- Cancelling appointments.
- Retrieving appointment availability.

**Current test result: 8 tests passing.**

## Database

SlayFirst uses SQLite to store salon services and appointment records.

The local database is generated within the `data/` directory and is excluded from Git through `.gitignore`. Each developer initialises their own local database.

Automated tests use an isolated in-memory database.

## Project Scope

This project is being developed as part of the Demand 2 Software Engineering programme.

The current phase focuses on developing a functional appointment booking REST API.

Future development may include:
- A customer-facing booking interface.
- Staff appointment management.
- Customer authentication.
- Additional salon management functionality.

## Project Repository

[GitHub — PatiencePhakathi/slayfirst-api](https://github.com/PatiencePhakathi/slayfirst-api)

---

**SlayFirst — You booked. We keep your spot.**