package com.example.hallbooking.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

/**
 * Keeps BookingID continuous after a restart.
 *
 * H2 pre-allocates auto-increment numbers in blocks of 32. When the app is stopped with the red
 * "Terminate" button in Eclipse, the unused block is lost and the next run continues from 33, 34...
 * On every start-up this runner moves the counter back to MAX(BookingID) + 1 so ids stay 1, 2, 3...
 */
@Component
public class IdSequenceFixer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(IdSequenceFixer.class);

    private final JdbcTemplate jdbc;

    public IdSequenceFixer(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Override
    public void run(ApplicationArguments args) {
        try {
            Integer max = jdbc.queryForObject("SELECT COALESCE(MAX(BookingID), 0) FROM MarriageHallBookings", Integer.class);
            int next = (max == null ? 0 : max) + 1;
            jdbc.execute("ALTER TABLE MarriageHallBookings ALTER COLUMN BookingID RESTART WITH " + next);
            log.info("BookingID counter aligned - next id will be {}", next);
        } catch (Exception e) {
            // never stop the application because of this convenience step (e.g. non-H2 database)
            log.warn("Could not realign BookingID counter: {}", e.getMessage());
        }
    }
}
