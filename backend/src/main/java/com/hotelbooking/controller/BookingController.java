package com.hotelbooking.controller;

import com.hotelbooking.model.BookingRequest;
import com.hotelbooking.model.BookingResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {
  private final List<BookingResponse> bookings = new ArrayList<>();

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public BookingResponse createBooking(@Valid @RequestBody BookingRequest request) {
    BookingResponse response = new BookingResponse(
        UUID.randomUUID().toString(),
        request.getGuestName(),
        request.getEmail(),
        request.getRoomType(),
        request.getCheckIn(),
        request.getCheckOut(),
        request.getGuests(),
        "Pending");

    bookings.add(response);
    return response;
  }

  @GetMapping
  public List<BookingResponse> listBookings() {
    return new ArrayList<>(bookings);
  }
}
