# Parking Slot Management System

Simple full-stack project:
- Frontend: HTML, CSS, JavaScript
- Backend: Java Spring Boot
- Database: H2 (easy to run without MySQL)

## Run backend
1. Install Java 17+ and Maven.
2. Open the `backend` folder.
3. Run:
   `mvn spring-boot:run`
4. Open `frontend/index.html` in a browser.

Backend API:
- GET `/api/parking`
- POST `/api/parking/park`
- PUT `/api/parking/{id}/vacate`

Default slots: 1 to 10.
