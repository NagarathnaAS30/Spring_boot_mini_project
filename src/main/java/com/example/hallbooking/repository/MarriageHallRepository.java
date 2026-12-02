package com.example.hallbooking.repository;

import com.example.hallbooking.entity.MarriageHallBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MarriageHallRepository extends JpaRepository<MarriageHallBooking, Integer> {

    // ---- Custom query signatures required by the specification ----
    List<MarriageHallBooking> findByEventDateBetween(LocalDate start, LocalDate end);

    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(Integer capacity);

    List<MarriageHallBooking> findByBookingStatusIgnoreCase(String status);

    // ---- Double-booking check: same hall, same date, not cancelled, ignoring the record being updated ----
    @Query("SELECT COUNT(b) FROM MarriageHallBooking b "
         + "WHERE LOWER(b.hallName) = LOWER(:hallName) "
         + "AND b.eventDate = :eventDate "
         + "AND UPPER(b.bookingStatus) <> 'CANCELLED' "
         + "AND b.bookingId <> :excludeId")
    long countConflicts(@Param("hallName") String hallName,
                        @Param("eventDate") LocalDate eventDate,
                        @Param("excludeId") Integer excludeId);
}
