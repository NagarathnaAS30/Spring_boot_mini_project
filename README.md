<<<<<<< HEAD
# Marriage Hall Booking Management System (Mini Project 7)

Spring Boot 3 REST API + Bootstrap 5 / Vanilla JS frontend, H2 database, Spring Data JPA.

## Layers
| Layer | Package / File |
|-------|----------------|
| 4 - Database (H2) | table `MarriageHallBookings` (see `docs/schema.sql`) |
| 3 - Persistence | `entity.MarriageHallBooking`, `repository.MarriageHallRepository` |
| 2 - Business logic | `service.MarriageHallService`, `service.MarriageHallServiceImpl` |
| 1 - Presentation | `controller.MarriageHallController`, `static/index.html`, `static/js/app.js` |

## Run (Eclipse)
1. Install JDK 17+. No database installation needed (H2 is embedded).
2. (Optional) H2 console: http://localhost:8080/h2-console -> JDBC URL `jdbc:h2:file:./data/hallbookingdb`, user `sa`, empty password.
3. Eclipse: File > Import > Maven > Existing Maven Projects > select this folder > Finish.
4. Right click project > Maven > Update Project (Alt+F5), tick "Force Update".
5. Right click `MarriageHallBookingApplication.java` > Run As > Java Application.
6. Open http://localhost:8080

## Endpoints
| Operation | Method | Path | Status |
|-----------|--------|------|--------|
| HallBookAdd | POST | /api/v1/hall-bookings | 201 |
| HallBookDisplay | GET | /api/v1/hall-bookings | 200 |
| HallBookGetId | GET | /api/v1/hall-bookings/{id} | 200 |
| HallBookUpdate | PUT | /api/v1/hall-bookings/{id} | 200 |
| HallBookCancel | DELETE | /api/v1/hall-bookings/{id} | 204 |
| Rep: Dates | GET | /api/v1/hall-bookings/reports/dates?start=&end= | 200 |
| Rep: Capacity | GET | /api/v1/hall-bookings/reports/capacity?minCapacity= | 200 |
| Rep: Status | GET | /api/v1/hall-bookings/reports/status?status= | 200 |

Errors: 400 (validation), 404 (not found), 409 (double booking) with JSON `{timestamp,status,error,message,errors}`.

## Sample POST body
```json
{
  "customerName": "Ravi Kumar",
  "hallName": "Grand Royal Hall",
  "eventDate": "2027-02-14",
  "hallCapacity": 300,
  "rentAmount": 150000.00,
  "bookingStatus": "CONFIRMED"
}
```

## Troubleshooting: "Failed to fetch"
That message means the browser could not reach the Spring Boot server. Check:
1. The app is running (Eclipse console shows `Started MarriageHallBookingApplication`) and no other program is using port 8080.
2. Open the UI at **http://localhost:8080** (not by double-clicking index.html). The frontend also works from file:// because CORS is enabled and the JS falls back to http://localhost:8080.

## API guide & Postman
- In the app, open the **API guide** tab (http://localhost:8080/#api) - every endpoint has a live "Send request" button.
- Import `postman/Marriage_Hall_Booking_API.postman_collection.json` into Postman (Import > File). Variable `baseUrl` = http://localhost:8080.
  Run the collection with the Collection Runner: CRUD -> Reports -> Negative tests -> Cleanup (each request has tests).

## Marriage hall buttons
The booking form shows clickable hall buttons (Grand Royal Hall, Shubh Mangal Palace, Rajmahal Banquet, Kalyana Mantapa, Pushpa Garden Lawn, Moti Mahal Convention) that fill the hall name and suggest capacity/rent. The Smart Reports panel has a quick filter row by hall with booking counts. Edit the `HALLS` array in `static/js/app.js` to add your own halls.

## Booking ids jump (1, 2 ... 33, 34)?
H2 reserves auto-increment numbers in blocks of 32. Stopping the app with Eclipse's red Terminate button loses the unused block, so the next run continued from 33. `config/IdSequenceFixer` now resets the counter to MAX(BookingID)+1 on every start-up, so ids stay 1, 2, 3...
To start again from 1: stop the app, delete the `data` folder in the project root (Eclipse: right click project > Refresh afterwards) and run again.

## Deploy online (Render, Docker)
1. Push this folder to a GitHub repository (the `Dockerfile` is in the project root).
2. Render > New > Web Service > connect the repo > Language: **Docker**.
3. If the repo root contains this project folder, open *Advanced* and set **Root Directory** to the folder name; keep **Dockerfile Path** as `./Dockerfile`.
4. Instance type: Free. Deploy. The app reads Render's `PORT` automatically; open the `.onrender.com` URL.
Note: on the free plan the instance sleeps after inactivity and the H2 file is wiped on restart/redeploy - use an external database for permanent data.
=======
# Spring_boot_mini_project
>>>>>>> c408c5665b9985c9ad0715e82495e20fad259b6d


# 💍 Shubh Vivah – Marriage Hall Booking Management System

## 1. Project Overview

Shubh Vivah is a web-based Marriage Hall Booking Management System developed using Java, Spring Boot, Spring Data JPA, HTML, CSS, JavaScript and H2 Database.

The main purpose of this project is to simplify marriage hall reservation and booking management. It allows users to create, view, update and cancel hall bookings through a user-friendly web interface.

The system also provides booking reports, booking status management, validation and duplicate booking prevention.

### Project Details

| Details | Description |
|---|---|
| Project Name | Marriage Hall Booking Management System |
| Application Name | Shubh Vivah |
| Project Type | Mini Project |
| Backend | Java, Spring Boot |
| Frontend | HTML, CSS, JavaScript |
| Database | H2 Database |
| ORM | Hibernate / Spring Data JPA |
| API Type | REST API |
| Build Tool | Maven |
| Java Version | 17 |
| Spring Boot Version | 3.3.5 |
| Deployment | Docker, Render |

---

## 2. Project Objectives

The main objectives of this project are:

1. To develop an online marriage hall booking management system.
2. To simplify the process of reserving marriage halls.
3. To maintain customer and booking information.
4. To prevent duplicate bookings for the same hall and date.
5. To provide booking details through REST APIs.
6. To implement Create, Read, Update and Delete operations.
7. To generate reports based on event dates, hall capacity and booking status.
8. To provide a simple and user-friendly interface.
9. To validate customer and booking information.
10. To manage booking records efficiently.

---

## 3. Complete Project Structure

The following is the actual folder structure of the project.

```text
marriage-hall-booking-deploy/
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── render.yaml
├── pom.xml
├── README.md
│
├── docs/
│   └── schema.sql
│
├── postman/
│   └── Marriage_Hall_Booking_API.postman_collection.json
│
└── src/
    │
    └── main/
        │
        ├── java/
        │   │
        │   └── com/
        │       │
        │       └── example/
        │           │
        │           └── hallbooking/
        │               │
        │               ├── MarriageHallBookingApplication.java
        │               │
        │               ├── config/
        │               │   ├── CorsConfig.java
        │               │   └── IdSequenceFixer.java
        │               │
        │               ├── controller/
        │               │   └── MarriageHallController.java
        │               │
        │               ├── dto/
        │               │   └── HallBookingDTO.java
        │               │
        │               ├── entity/
        │               │   └── MarriageHallBooking.java
        │               │
        │               ├── exception/
        │               │   ├── GlobalExceptionHandler.java
        │               │   ├── BookingConflictException.java
        │               │   └── ResourceNotFoundException.java
        │               │
        │               ├── repository/
        │               │   └── MarriageHallRepository.java
        │               │
        │               └── service/
        │                   ├── MarriageHallService.java
        │                   └── MarriageHallServiceImpl.java
        │
        └── resources/
            │
            ├── application.properties
            │
            └── static/
                ├── index.html
                │
                ├── css/
                │   └── style.css
                │
                └── js/
                    └── app.js
```

---

## 4. Explanation of Project Structure

### A. Root Directory

| File | Description |
|---|---|
| pom.xml | Manages Maven dependencies and project configuration. |
| README.md | Contains complete project documentation. |
| Dockerfile | Defines the Docker build and execution process. |
| render.yaml | Contains Render deployment configuration. |
| .gitignore | Specifies files ignored by Git. |
| .dockerignore | Specifies files excluded from the Docker build context. |

### B. Main Java Package

Location:

`src/main/java/com/example/hallbooking/`

**1. MarriageHallBookingApplication.java**

- Main entry point of the Spring Boot application.
- Contains the main() method.
- Starts the embedded Tomcat server.
- Uses the @SpringBootApplication annotation.

**2. config Package**

Contains application configuration classes.

- CorsConfig.java: Configures Cross-Origin Resource Sharing (CORS), allowing frontend requests to access backend APIs.
- IdSequenceFixer.java: Aligns the H2 database booking ID sequence with the next available ID when the application starts.

**3. controller Package**

MarriageHallController.java

- Handles incoming HTTP requests.
- Defines REST API endpoints.
- Connects frontend requests with service methods.
- Handles POST, GET, PUT and DELETE operations.

**4. dto Package**

HallBookingDTO.java

- DTO stands for Data Transfer Object.
- Transfers booking information between the frontend and backend.
- Contains validation annotations.
- Validates customer name, hall name, event date, capacity, rent and booking status.

**5. entity Package**

MarriageHallBooking.java

- Represents the database entity.
- Maps Java objects to the MarriageHallBookings database table.
- Defines booking fields using JPA annotations.
- Uses BookingID as the primary key.

**6. exception Package**

Contains custom exception handling classes.

- GlobalExceptionHandler.java: Handles application errors and returns structured JSON responses.
- BookingConflictException.java: Handles duplicate hall booking errors.
- ResourceNotFoundException.java: Handles requests for booking IDs that do not exist.

**7. repository Package**

MarriageHallRepository.java

- Communicates with the database.
- Extends JpaRepository.
- Provides database CRUD operations.
- Contains custom queries for date, capacity, status and duplicate booking checks.

**8. service Package**

MarriageHallService.java

- Defines the business operation methods.

MarriageHallServiceImpl.java

- Implements the service interface.
- Contains booking business logic.
- Performs validation.
- Checks duplicate bookings.
- Converts DTO objects into entity objects and vice versa.

### C. Resources Directory

Location:

`src/main/resources/`

**application.properties**

- Configures application name and server port.
- Configures H2 database connection.
- Configures Hibernate and JPA.
- Enables the H2 database console.

**static/index.html**

- Provides the frontend structure.
- Contains the navigation bar, booking form, statistics, tables and API guide.

**static/css/style.css**

- Defines the frontend design.
- Controls colors, layouts, buttons, forms, tables and responsive styling.

**static/js/app.js**

- Connects the frontend to REST APIs.
- Displays booking information.
- Handles form submissions.
- Performs create, update and delete operations.
- Calculates dashboard statistics.
- Handles report filters and API requests.

### D. Documentation and Testing

**docs/schema.sql**

Contains the reference SQL schema for the H2 database.

**postman/Marriage_Hall_Booking_API.postman_collection.json**

Contains the Postman API collection for testing booking operations, reports and negative test cases.

---

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming language |
| Spring Boot 3.3.5 | Backend application framework |
| Spring Web | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| H2 Database | Data storage |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive UI components |
| Maven | Dependency management |
| Postman | API testing |
| Git and GitHub | Version control |
| Docker | Containerization |
| Render | Cloud deployment |

---

## 6. System Architecture

The project follows a layered architecture.

```text
       USER
         |
         v
   FRONTEND LAYER
   HTML + CSS + JavaScript
         |
         v
   CONTROLLER LAYER
   MarriageHallController
         |
         v
    SERVICE LAYER
   MarriageHallService
   MarriageHallServiceImpl
         |
         v
  REPOSITORY LAYER
   MarriageHallRepository
         |
         v
    DATABASE LAYER
       H2 Database
         |
         v
   MarriageHallBookings
```

### Working Procedure

1. The user enters booking details through the frontend.
2. JavaScript sends an HTTP request to the Spring Boot REST API.
3. The controller receives the request.
4. The service layer validates the booking information.
5. The repository communicates with the H2 database.
6. The database stores or retrieves the booking details.
7. The backend sends a JSON response.
8. JavaScript displays the result on the webpage.

---

## 7. Database Design

### Database Name

`hallbookingdb`

### Table Name

`MarriageHallBookings`

### Database Fields

| Column Name | Data Type | Description |
|---|---|---|
| BookingID | INT | Primary key, auto-generated |
| CustomerName | VARCHAR(100) | Customer name |
| HallName | VARCHAR(100) | Marriage hall name |
| EventDate | DATE | Event date |
| HallCapacity | INT | Maximum hall capacity |
| RentAmount | DECIMAL(10,2) | Hall rental amount |
| BookingStatus | VARCHAR(20) | Booking status |

### Database Schema

```sql
CREATE TABLE IF NOT EXISTS MarriageHallBookings (
    BookingID INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    CustomerName VARCHAR(100) NOT NULL,
    HallName VARCHAR(100) NOT NULL,
    EventDate DATE NOT NULL,
    HallCapacity INT NOT NULL,
    RentAmount DECIMAL(10,2) NOT NULL,
    BookingStatus VARCHAR(20) NOT NULL
);
```

Hibernate automatically creates or updates the database table using the JPA configuration.

### Database Configuration

File: `src/main/resources/application.properties`

```properties
spring.application.name=marriage-hall-booking

server.port=${PORT:8080}

spring.datasource.url=jdbc:h2:file:./data/hallbookingdb;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### Accessing H2 Console

Open:

`http://localhost:8080/h2-console`

Use the following credentials:

- JDBC URL: `jdbc:h2:file:./data/hallbookingdb`
- Username: `sa`
- Password: Leave empty.

---

## 8. Main Features

### 1. Add New Booking

- Enter customer name.
- Select marriage hall.
- Choose event date.
- Enter hall capacity.
- Enter rent amount.
- Select booking status.
- Save booking information.

### 2. View All Bookings

Displays all saved marriage hall booking records.

### 3. Update Booking

Allows users to modify existing booking information.

### 4. Cancel Booking

Allows users to delete an existing booking using its booking ID.

### 5. Dashboard Statistics

Displays:

- Total bookings.
- Confirmed bookings.
- Pending bookings.
- Confirmed booking revenue.

### 6. Smart Reports

Provides reports based on:

- Event date range.
- Minimum hall capacity.
- Booking status.

### 7. Hall Selection

The frontend provides predefined hall selections:

- Grand Royal Hall
- Shubh Mangal Palace
- Rajmahal Banquet
- Kalyana Mantapa
- Pushpa Garden Lawn
- Moti Mahal Convention

The hall selection also suggests capacity and rent values.

### 8. Duplicate Booking Prevention

The system checks whether the same hall is already booked on the same event date.

Cancelled bookings do not block a new booking.

### 9. API Guide

Provides information about REST API operations and allows users to send API requests from the application.

---

## 9. Booking Validation Rules

The system applies the following validation rules:

| Field | Validation |
|---|---|
| Customer Name | Required, maximum 100 characters |
| Hall Name | Required, maximum 100 characters |
| Event Date | Must be a future date |
| Hall Capacity | Must be greater than 50 |
| Rent Amount | Must be greater than zero |
| Booking Status | CONFIRMED, PENDING or CANCELLED |

### Booking Status

**CONFIRMED:** Booking is confirmed.

**PENDING:** Booking is awaiting confirmation.

**CANCELLED:** Booking is cancelled.

---

## 10. REST API Endpoints

Base URL:

`http://localhost:8080/api/v1/hall-bookings`

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Booking | POST | /api/v1/hall-bookings |
| Display All Bookings | GET | /api/v1/hall-bookings |
| Get Booking by ID | GET | /api/v1/hall-bookings/{id} |
| Update Booking | PUT | /api/v1/hall-bookings/{id} |
| Cancel Booking | DELETE | /api/v1/hall-bookings/{id} |
| Date Report | GET | /api/v1/hall-bookings/reports/dates |
| Capacity Report | GET | /api/v1/hall-bookings/reports/capacity |
| Status Report | GET | /api/v1/hall-bookings/reports/status |

### Sample JSON Request

```json
{
  "customerName": "Ravi Kumar",
  "hallName": "Grand Royal Hall",
  "eventDate": "2027-02-14",
  "hallCapacity": 300,
  "rentAmount": 150000.00,
  "bookingStatus": "CONFIRMED"
}
```

### Sample API Requests

**Add Booking**

```http
POST /api/v1/hall-bookings
```

**Display All Bookings**

```http
GET /api/v1/hall-bookings
```

**Get Booking by ID**

```http
GET /api/v1/hall-bookings/1
```

**Update Booking**

```http
PUT /api/v1/hall-bookings/1
```

**Delete Booking**

```http
DELETE /api/v1/hall-bookings/1
```

**Date Report**

```http
GET /api/v1/hall-bookings/reports/dates?start=2027-01-01&end=2027-12-31
```

**Capacity Report**

```http
GET /api/v1/hall-bookings/reports/capacity?minCapacity=300
```

**Status Report**

```http
GET /api/v1/hall-bookings/reports/status?status=CONFIRMED
```

### HTTP Response Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Booking created successfully |
| 204 | Booking deleted successfully |
| 400 | Invalid input or validation error |
| 404 | Booking not found |
| 409 | Duplicate booking conflict |
| 500 | Internal server error |

---

## 11. Software and Hardware Requirements

### Software Requirements

- Operating System: Windows 10/11 or Linux.
- Java Development Kit: JDK 17.
- IDE: Eclipse / IntelliJ IDEA / Visual Studio Code.
- Maven: Maven build tool.
- Browser: Google Chrome / Microsoft Edge.
- Postman: API testing tool.
- Git: Version control.
- Docker Desktop: Container execution (optional).

### Hardware Requirements

- Processor: Intel i3 or equivalent.
- RAM: Minimum 4 GB.
- Storage: Minimum 500 MB available.
- Internet connection: Required for downloading dependencies and cloud deployment.

---

## 12. Installation and Execution Procedure

### Step 1: Install Java

Install JDK 17.

Verify installation:

```bash
java -version
```

### Step 2: Install Maven

Verify Maven:

```bash
mvn -version
```

### Step 3: Download the Project

Clone the GitHub repository:

```bash
git clone https://github.com/NagarathnaAS30/Spring_boot_mini_project.git
```

### Step 4: Open the Project

Open the project folder in Eclipse, IntelliJ IDEA or VS Code.

### Step 5: Update Maven Dependencies

Open the terminal in the project root directory.

Execute:

```bash
mvn clean install
```

### Step 6: Run the Application

Execute:

```bash
mvn spring-boot:run
```

Alternatively, run:

`MarriageHallBookingApplication.java`

using the IDE.

### Step 7: Open the Application

Open your browser and enter:

`http://localhost:8080`

The Shubh Vivah Marriage Hall Booking application will be displayed.

### Step 8: Test the Application

1. Click New Booking.
2. Enter customer information.
3. Select a marriage hall.
4. Select an event date.
5. Enter capacity and rent.
6. Select the booking status.
7. Submit the booking.
8. View the saved booking.
9. Test editing and cancellation.
10. Test the Smart Reports section.

---

## 13. API Testing Using Postman

The project includes a Postman collection.

File:

`postman/Marriage_Hall_Booking_API.postman_collection.json`

### Testing Procedure

1. Open Postman.
2. Click Import.
3. Select the JSON collection file.
4. Import the collection.
5. Set the base URL variable to:

```text
http://localhost:8080
```

6. Execute the requests.

The collection includes:

- CRUD operations.
- Booking reports.
- Negative test cases.
- Cleanup requests.

---

## 14. GitHub Upload Procedure

### Step 1: Open Terminal

Navigate to your project directory.

```bash
cd path/to/marriage-hall-booking-deploy
```

### Step 2: Initialize Git

```bash
git init
```

### Step 3: Add Remote Repository

```bash
git remote add origin https://github.com/NagarathnaAS30/Spring_boot_mini_project.git
```

If the remote already exists:

```bash
git remote set-url origin https://github.com/NagarathnaAS30/Spring_boot_mini_project.git
```

### Step 4: Add Files

```bash
git add .
```

### Step 5: Commit Changes

```bash
git commit -m "Update Marriage Hall Booking project documentation"
```

### Step 6: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

If the remote repository already contains commits, pull and reconcile those changes before pushing.

---

## 15. Docker Deployment Procedure

The project includes a Dockerfile with two stages:

1. Build Stage: Uses Maven and Java 17 to build the Spring Boot application.
2. Runtime Stage: Uses Java 17 JRE to execute the generated JAR file.

### Build Docker Image

```bash
docker build -t marriage-hall-booking .
```

### Run Docker Container

```bash
docker run -p 8080:8080 marriage-hall-booking
```

### Open Application

```text
http://localhost:8080
```

---

## 16. Deploying the Project Using Render

The project includes `Dockerfile` and `render.yaml` for deployment.

### Deployment Steps

1. Push the complete project to GitHub.
2. Log in to Render.
3. Click New.
4. Select Web Service.
5. Connect your GitHub repository.
6. Select the Marriage Hall Booking repository.
7. Choose Docker as the runtime.
8. Confirm the Dockerfile path is `./Dockerfile`.
9. Set the root directory to the project directory if required.
10. Select the available instance plan.
11. Click Deploy.
12. Wait until the deployment completes.
13. Open the generated Render URL.

The application reads the deployment port using the PORT environment variable.

**Important:** The current project uses a file-based H2 database. Render's temporary filesystem does not guarantee permanent database storage across restarts or redeployments. Use a persistent disk or external database for production data. The current Dockerfile also disables the H2 console for public deployment.

---

## 17. Error Handling

The project implements centralized exception handling using GlobalExceptionHandler.java.

The system handles:

- Invalid customer information.
- Invalid event dates.
- Invalid capacity.
- Invalid rent amount.
- Missing booking IDs.
- Duplicate hall bookings.
- Invalid request parameters.
- Unexpected server errors.

The API returns structured JSON error responses.

Example:

```json
{
  "status": 409,
  "error": "Conflict",
  "message": "Hall is already booked on the selected date."
}
```

---

## 18. Advantages of the Project

1. Easy marriage hall reservation management.
2. Reduces manual booking work.
3. Prevents duplicate reservations.
4. Provides centralized booking records.
5. Easy modification and cancellation.
6. Provides quick booking reports.
7. User-friendly frontend.
8. REST API-based architecture.
9. Easy local execution.
10. Supports Docker-based deployment.

---

## 19. Limitations

1. The current application does not implement user authentication.
2. The application uses an embedded H2 database.
3. Payment gateway integration is not implemented.
4. Email and SMS notifications are not implemented.
5. The predefined hall information is maintained in the frontend JavaScript.
6. Production deployment requires persistent database storage.

---

## 20. Future Enhancements

The following features can be added in future versions:

1. User registration and login.
2. Admin dashboard.
3. Online payment integration.
4. Email and SMS booking notifications.
5. Real-time hall availability checking.
6. Customer booking history.
7. Multiple user roles.
8. PDF booking receipt generation.
9. Advanced booking analytics.
10. Integration with MySQL or PostgreSQL for production storage.

---

## 21. Conclusion

The Marriage Hall Booking Management System provides an efficient solution for managing marriage hall reservations.

The application combines a user-friendly frontend with a Java Spring Boot backend and H2 database. It supports booking creation, viewing, modification, cancellation, validation, duplicate booking prevention and report generation.

The project demonstrates the practical implementation of REST API development, layered architecture, database connectivity, frontend-backend integration, exception handling and Docker deployment.

This project helps reduce manual work and improves the efficiency of marriage hall booking management.

---

## 22. Author and Project Information

**Project:** Marriage Hall Booking Management System

**Application Name:** Shubh Vivah

**Technology:** Java, Spring Boot, H2 Database, HTML, CSS and JavaScript

**GitHub Repository:**

https://github.com/NagarathnaAS30/Spring_boot_mini_project

**Project Category:** Academic Mini Project

---





<img width="1533" height="692" alt="Screenshot 2026-12-01 175237" src="https://github.com/user-attachments/assets/7178f18e-73da-40bb-80b0-d6678d589477" />

<img width="546" height="567" alt="Screenshot 2026-12-05 220639" src="https://github.com/user-attachments/assets/39ee16e6-3064-4aad-bf85-75b5e7ee6b61" />



<img width="1522" height="722" alt="Screenshot 2026-12-01 175414" src="https://github.com/user-attachments/assets/4984a32b-44ab-4750-94f8-2241f3b1cdbf" />

<img width="1521" height="687" alt="Screenshot 2026-12-01 211216" src="https://github.com/user-attachments/assets/93e7e7cb-e4e6-4b67-89d2-70309c91a457" />

<img width="1496" height="633" alt="Screenshot 2026-12-01 211236" src="https://github.com/user-attachments/assets/3e4ddd17-0544-4173-a269-b33371e80995" />





