# SlayFirst — System Design

## 1. Project Overview

**Project name:** SlayFirst  
**Tagline:** You booked. We keep your spot.

SlayFirst is an appointment booking REST API designed for a small hair and beauty salon in Johannesburg. It allows customers to view salon services, check available appointment slots, create bookings, view appointments, reschedule appointments and cancel bookings.

The system uses Node.js, Express.js and SQLite.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| SQLite | Database |
| better-sqlite3 | SQLite database integration |
| Jest | Automated testing |
| Supertest | API endpoint testing |
| Swagger | API documentation |
| GitHub Actions | Continuous integration |
| Docker | Application containerisation |

## 3. API Endpoint Design

| Method | Endpoint | Description |
|---|---|---|
| GET | `/services` | Retrieves all salon services |
| GET | `/availability?date=YYYY-MM-DD&serviceId=ID` | Retrieves available appointment slots |
| POST | `/bookings` | Creates a new appointment |
| GET | `/bookings?date=YYYY-MM-DD` | Retrieves appointments for a selected date |
| PUT | `/bookings/:id` | Reschedules an existing appointment |
| DELETE | `/bookings/:id` | Cancels an appointment |

### HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Booking successfully created |
| 400 | Invalid request or past booking |
| 404 | Requested resource not found |
| 409 | Booking time conflicts with an existing appointment |
| 500 | Internal server error |

## 4. Database Design

The application uses SQLite with two main tables.

### Services table

| Field | Description |
|---|---|
| id | Unique service identifier |
| name | Name of the salon service |
| duration_minutes | Estimated service duration |
| price | Service price |

### Bookings table

| Field | Description |
|---|---|
| id | Unique booking identifier |
| customer_name | Customer's name |
| service_id | Reference to the selected service |
| date | Appointment date |
| time | Appointment start time |
| duration_minutes | Duration of the appointment |
| status | Booking status, such as CONFIRMED or CANCELLED |
| created_at | Booking creation timestamp |
| updated_at | Last update timestamp |

The `service_id` field links a booking to a service in the Services table.

## 5. Booking Flow

1. The customer requests the available salon services.
2. The customer selects a service and appointment date.
3. The system calculates available appointment slots.
4. The customer selects a time and submits booking details.
5. The system validates the booking information.
6. The system checks operating hours and existing bookings.
7. If the slot is available, the booking is saved in SQLite.
8. If the slot conflicts with another booking, the API rejects the request.
9. Customers can later view, reschedule or cancel their bookings.

### Booking Flow Diagram

```mermaid
flowchart TD
    A[Customer requests services] --> B[Select service and date]
    B --> C[Check available slots]
    C --> D[Select appointment time]
    D --> E[Submit booking]
    E --> F[Validate booking details]
    F --> G{Valid and available?}
    G -->|Yes| H[Save booking in SQLite]
    H --> I[Return booking confirmation]
    G -->|No| J[Return error response]
```

## 6. Business Rules

- Customers cannot book appointments in the past.
- Customers must select an existing salon service.
- Appointments must fall within the salon's operating hours.
- The system must prevent overlapping appointments.
- Cancelled bookings must not block available time slots.
- Rescheduled bookings must pass the same validation rules as new bookings.
- The duration of an appointment depends on the selected service.

## 7. Operating Hours

| Day | Operating hours |
|---|---|
| Monday – Friday | 09:00 – 17:00 |
| Saturday | 09:00 – 15:00 |
| Sunday | Closed |

## 8. System Architecture

The application follows a layered structure:

- **Routes:** Define API endpoints.
- **Controllers:** Handle incoming HTTP requests and responses.
- **Services:** Apply booking business rules and validation.
- **Models:** Interact with the SQLite database.
- **Database:** Stores salon services and customer bookings.
- **Tests:** Verify API functionality and business rules.

This separation improves maintainability, readability and testing.