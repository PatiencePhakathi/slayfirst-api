# SlayFirst — Test Log

## 1. Testing Overview

SlayFirst uses Jest and Supertest to perform automated API testing.

The purpose of testing is to verify that the API behaves correctly, validates booking information and prevents conflicting appointments.

## 2. Test Environment

| Item | Details |
|---|---|
| Testing framework | Jest |
| HTTP testing library | Supertest |
| Runtime | Node.js |
| Database | SQLite |
| Application | SlayFirst REST API |

## 3. Automated Test Results

The following tests were executed using `npm test`.

| No. | Test | Expected result | Actual result |
|---|---|---|---|
| 1 | GET `/services` | Return salon services | PASS |
| 2 | POST `/bookings` | Successfully create a booking | PASS |
| 3 | POST `/bookings` with overlapping appointment | Reject conflicting booking | PASS |
| 4 | POST `/bookings` with a past date | Reject past booking | PASS |
| 5 | GET `/bookings` | Return bookings for a selected date | PASS |
| 6 | PUT `/bookings/:id` | Successfully reschedule a booking | PASS |
| 7 | DELETE `/bookings/:id` | Successfully cancel a booking | PASS |
| 8 | GET `/availability` | Return available appointment slots | PASS |
| 9 | POST /bookings with missing customer name | Reject invalid booking (HTTP 400) | PASS |
| 10 | POST /bookings with non-existent service | Reject invalid service (HTTP 404) | PASS |
| 11 | POST /bookings outside operating hours | Reject booking outside operating hours (HTTP 400) | PASS |
| 12 | PUT /bookings/:id into an occupied slot | Reject conflicting reschedule (HTTP 409) | PASS |

## 4. Test Execution Summary

**Command executed:**

```bash
npm test
```

**Latest recorded result:**

- Test suites: 1 passed
- Tests: 12 passed
- Tests failed: 0
- Snapshots: 0

**Overall result: PASS**

## 5. Automated Testing Conclusion

All twelve automated tests passed successfully. The results demonstrate that the SlayFirst API correctly handles service retrieval, booking creation, availability, booking validation, prevention of conflicting appointments, rescheduling and cancellation.

## 6. Manual API Testing – Docker and Swagger

**Test Date:** 6 December 2026

**Testing Environment:**
- Docker Desktop
- Node.js 22
- Express.js
- SQLite
- Swagger UI

**API Base URL:** `http://localhost:3001`

### Manual Test Results

| No. | Endpoint | Expected result | Actual result | Status |
|---|---|---|---|---|
| 1 | GET `/services` | Retrieve salon services | HTTP 200; five services returned | PASS |
| 2 | GET `/availability` | Retrieve available slots | HTTP 200; available slots returned | PASS |
| 3 | POST `/bookings` | Create a booking | HTTP 201; booking created | PASS |
| 4 | GET `/bookings` | Retrieve bookings by date | HTTP 200; confirmed booking returned | PASS |
| 5 | PUT `/bookings/2` | Reschedule a booking | HTTP 200; booking moved to 14:00 | PASS |
| 6 | DELETE `/bookings/2` | Cancel a booking | HTTP 200; status changed to CANCELLED | PASS |

### Additional Verification

- Confirmed that the Docker container starts successfully.
- Verified that the API documentation is accessible through Swagger UI.
- Confirmed that booking data persists using a Docker volume.
- Verified that cancelled bookings are excluded from the normal bookings listing.
- Confirmed that the existing confirmed booking remained unchanged after cancellation.

**Manual Testing Result: PASS**

All six API endpoints were successfully exercised through Swagger UI while the application was running in Docker.


## 7. Final Conclusion

The SlayFirst REST API successfully passed twelve automated tests using Jest and Supertest, as well as six manual API endpoint tests using Swagger UI in a Docker environment.

Testing verified the core booking functionality, including service retrieval, appointment availability, booking creation, date-based booking retrieval, rescheduling and cancellation.

The results demonstrate that the main API functionality is working as expected. Further testing and improvements can be introduced as the application develops.