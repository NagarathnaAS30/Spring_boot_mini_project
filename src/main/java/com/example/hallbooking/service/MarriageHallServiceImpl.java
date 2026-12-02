package com.example.hallbooking.service;

import com.example.hallbooking.dto.HallBookingDTO;
import com.example.hallbooking.entity.MarriageHallBooking;
import com.example.hallbooking.exception.BookingConflictException;
import com.example.hallbooking.exception.ResourceNotFoundException;
import com.example.hallbooking.repository.MarriageHallRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class MarriageHallServiceImpl implements MarriageHallService {

    private static final int MIN_CAPACITY_EXCLUSIVE = 50;

    private final MarriageHallRepository repository;

    public MarriageHallServiceImpl(MarriageHallRepository repository) {
        this.repository = repository;
    }

    // ---------------- CRUD ----------------

    @Override
    public HallBookingDTO addBooking(HallBookingDTO dto) {
        validateBusinessRules(dto);
        checkDoubleBooking(dto, -1);
        MarriageHallBooking entity = toEntity(dto, new MarriageHallBooking());
        return toDTO(repository.save(entity));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getAllBookings() {
        return repository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public HallBookingDTO getBookingById(Integer id) {
        return toDTO(findOrThrow(id));
    }

    @Override
    public HallBookingDTO updateBooking(Integer id, HallBookingDTO dto) {
        MarriageHallBooking existing = findOrThrow(id);
        validateBusinessRules(dto);
        checkDoubleBooking(dto, id);
        toEntity(dto, existing);
        return toDTO(repository.save(existing));
    }

    @Override
    public void cancelBooking(Integer id) {
        MarriageHallBooking existing = findOrThrow(id);
        repository.delete(existing);
    }

    // ---------------- Reports ----------------

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByDateRange(LocalDate start, LocalDate end) {
        if (start == null || end == null) {
            throw new IllegalArgumentException("Both start and end dates are required");
        }
        if (end.isBefore(start)) {
            throw new IllegalArgumentException("End date must not be before start date");
        }
        return repository.findByEventDateBetween(start, end).stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByMinCapacity(Integer minCapacity) {
        if (minCapacity == null || minCapacity < 0) {
            throw new IllegalArgumentException("minCapacity must be a non-negative number");
        }
        return repository.findByHallCapacityGreaterThanEqual(minCapacity).stream().map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByStatus(String status) {
        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("status is required");
        }
        return repository.findByBookingStatusIgnoreCase(status.trim()).stream().map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ---------------- Business rules ----------------

    /** Future event date, capacity > 50, rent > 0 (also enforced on the DTO; repeated here for safety). */
    private void validateBusinessRules(HallBookingDTO dto) {
        if (dto.getEventDate() == null || !dto.getEventDate().isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Event date must be a future date");
        }
        if (dto.getHallCapacity() == null || dto.getHallCapacity() <= MIN_CAPACITY_EXCLUSIVE) {
            throw new IllegalArgumentException("Hall capacity must be greater than 50");
        }
        if (dto.getRentAmount() == null || dto.getRentAmount().signum() <= 0) {
            throw new IllegalArgumentException("Rent amount must be greater than 0");
        }
    }

    /** Same hall cannot be booked twice on the same date (cancelled bookings free the slot). */
    private void checkDoubleBooking(HallBookingDTO dto, Integer excludeId) {
        if ("CANCELLED".equalsIgnoreCase(dto.getBookingStatus())) {
            return;
        }
        long conflicts = repository.countConflicts(dto.getHallName().trim(), dto.getEventDate(), excludeId);
        if (conflicts > 0) {
            throw new BookingConflictException("Hall '" + dto.getHallName().trim()
                    + "' is already booked on " + dto.getEventDate() + ". Please choose another date or hall.");
        }
    }

    private MarriageHallBooking findOrThrow(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id " + id));
    }

    // ---------------- Mapping ----------------

    private MarriageHallBooking toEntity(HallBookingDTO dto, MarriageHallBooking entity) {
        entity.setCustomerName(dto.getCustomerName().trim());
        entity.setHallName(dto.getHallName().trim());
        entity.setEventDate(dto.getEventDate());
        entity.setHallCapacity(dto.getHallCapacity());
        entity.setRentAmount(dto.getRentAmount());
        entity.setBookingStatus(dto.getBookingStatus().trim().toUpperCase());
        return entity;
    }

    private HallBookingDTO toDTO(MarriageHallBooking e) {
        HallBookingDTO dto = new HallBookingDTO();
        dto.setBookingId(e.getBookingId());
        dto.setCustomerName(e.getCustomerName());
        dto.setHallName(e.getHallName());
        dto.setEventDate(e.getEventDate());
        dto.setHallCapacity(e.getHallCapacity());
        dto.setRentAmount(e.getRentAmount());
        dto.setBookingStatus(e.getBookingStatus());
        return dto;
    }
}
