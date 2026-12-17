package flightbooking.service;

import flightbooking.model.Booking;
import flightbooking.model.Flight;
import flightbooking.model.User;

import flightbooking.repository.BookingRepository;
import flightbooking.repository.FlightRepository;
import flightbooking.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    @Transactional
    public Booking addBooking(Booking booking) {

        Long userId = booking.getUser().getId();
        Long flightId = booking.getFlight().getId();

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Flight flight = flightRepository.findById(flightId)
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        if (flight.getAvailableSeats() <= 0) {
            throw new RuntimeException("No available seats");
        }

        flight.setAvailableSeats(flight.getAvailableSeats() - 1);

        booking.setUser(user);
        booking.setFlight(flight);
        booking.setBookingDate(LocalDateTime.now());
        booking.setStatus("CONFIRMED");

        flightRepository.save(flight);

        return bookingRepository.save(booking);
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    @Transactional
    public void deleteBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Flight flight = booking.getFlight();

        flight.setAvailableSeats(flight.getAvailableSeats() + 1);

        flightRepository.save(flight);

        bookingRepository.delete(booking);
    }
}