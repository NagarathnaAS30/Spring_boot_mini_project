-- H2 schema (Hibernate creates this table automatically with ddl-auto=update; kept for reference/screenshots)
CREATE TABLE IF NOT EXISTS MarriageHallBookings (
    BookingID     INT           NOT NULL AUTO_INCREMENT PRIMARY KEY,
    CustomerName  VARCHAR(100)  NOT NULL,
    HallName      VARCHAR(100)  NOT NULL,
    EventDate     DATE          NOT NULL,
    HallCapacity  INT           NOT NULL,
    RentAmount    DECIMAL(10,2) NOT NULL,
    BookingStatus VARCHAR(20)   NOT NULL
);
