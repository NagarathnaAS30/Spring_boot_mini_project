package com.example.hallbooking.service;

import com.example.hallbooking.dto.HallBookingDTO;

import java.time.LocalDate;
import java.util.List;

public interface MarriageHallService {

    HallBookingDTO addBooking(HallBookingDTO dto);

    List<HallBookingDTO> getAllBookings();

    HallBookingDTO getBookingById(Integer id);

    HallBookingDTO updateBooking(Integer id, HallBookingDTO dto);

    void cancelBooking(Integer id);

    List<HallBookingDTO> getBookingsByDateRange(LocalDate start, LocalDate end);

    List<HallBookingDTO> getBookingsByMinCapacity(Integer minCapacity);

    List<HallBookingDTO> getBookingsByStatus(String status);
}
