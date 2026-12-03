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



<img width="1533" height="692" alt="Screenshot 2026-12-01 175237" src="https://github.com/user-attachments/assets/7178f18e-73da-40bb-80b0-d6678d589477" />

<img width="1465" height="741" alt="Screenshot 2026-12-01 175307" src="https://github.com/user-attachments/assets/cb045c13-7aa1-4986-83ba-f00b40a1bfad" />


<img width="1522" height="722" alt="Screenshot 2026-12-01 175414" src="https://github.com/user-attachments/assets/4984a32b-44ab-4750-94f8-2241f3b1cdbf" />

<img width="1521" height="687" alt="Screenshot 2026-12-01 211216" src="https://github.com/user-attachments/assets/93e7e7cb-e4e6-4b67-89d2-70309c91a457" />

<img width="1496" height="633" alt="Screenshot 2026-12-01 211236" src="https://github.com/user-attachments/assets/3e4ddd17-0544-4173-a269-b33371e80995" />





