package com.example.hallbooking.controller;

import com.example.hallbooking.dto.HallBookingDTO;
import com.example.hallbooking.service.MarriageHallService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/hall-bookings")
public class MarriageHallController {

    private final MarriageHallService service;

    public MarriageHallController(MarriageHallService service) {
        this.service = service;
    }

    // HallBookAdd - POST - 201
    @PostMapping
    public ResponseEntity<HallBookingDTO> addBooking(@Valid @RequestBody HallBookingDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addBooking(dto));
    }

    // HallBookDisplay - GET - 200
    @GetMapping
    public ResponseEntity<List<HallBookingDTO>> getAllBookings() {
        return ResponseEntity.ok(service.getAllBookings());
    }

    // HallBookGetId - GET - 200
    @GetMapping("/{id}")
    public ResponseEntity<HallBookingDTO> getBookingById(@PathVariable("id") Integer id) {
        return ResponseEntity.ok(service.getBookingById(id));
    }

    // HallBookUpdate - PUT - 200
    @PutMapping("/{id}")
    public ResponseEntity<HallBookingDTO> updateBooking(@PathVariable("id") Integer id,
                                                        @Valid @RequestBody HallBookingDTO dto) {
        return ResponseEntity.ok(service.updateBooking(id, dto));
    }

    // HallBookCancel - DELETE - 204
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelBooking(@PathVariable("id") Integer id) {
        service.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }

    // Rep: Dates - GET - 200
    @GetMapping("/reports/dates")
    public ResponseEntity<List<HallBookingDTO>> reportByDates(
            @RequestParam("start") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam("end") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return ResponseEntity.ok(service.getBookingsByDateRange(start, end));
    }

    // Rep: Capacity - GET - 200
    @GetMapping("/reports/capacity")
    public ResponseEntity<List<HallBookingDTO>> reportByCapacity(@RequestParam("minCapacity") Integer minCapacity) {
        return ResponseEntity.ok(service.getBookingsByMinCapacity(minCapacity));
    }

    // Rep: Status - GET - 200
    @GetMapping("/reports/status")
    public ResponseEntity<List<HallBookingDTO>> reportByStatus(@RequestParam("status") String status) {
        return ResponseEntity.ok(service.getBookingsByStatus(status));
    }
}
