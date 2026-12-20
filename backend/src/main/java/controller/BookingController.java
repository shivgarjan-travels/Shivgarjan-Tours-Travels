
package com.shivgarjan.backend.controller;

import com.shivgarjan.backend.entity.Booking;
import com.shivgarjan.backend.repository.BookingRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(
    origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    },
    allowedHeaders = "*",
    allowCredentials = "true",
    methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.PUT,
        RequestMethod.OPTIONS
    }
)
public class BookingController {

    private final BookingRepository bookingRepository;

    public BookingController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // Save New Customer Booking - Public API
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        booking.setStatus("PENDING");
        return bookingRepository.save(booking);
    }

    // Get All Bookings - Admin Authentication Required
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Confirm or Reject Booking - Admin Authentication Required
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateBookingStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        if (!"CONFIRMED".equals(status) &&
            !"REJECTED".equals(status)) {

            return ResponseEntity.badRequest()
                    .body("Invalid booking status");
        }

        return bookingRepository.findById(id)
                .map(booking -> {
                    booking.setStatus(status);

                    Booking updatedBooking =
                            bookingRepository.save(booking);

                    return ResponseEntity.ok(updatedBooking);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
