package flightbooking.service;

import flightbooking.model.Booking;
import java.util.List;

public interface BookingService {

    Booking addBooking(Booking booking);

    List<Booking> getAllBookings();

    void deleteBooking(Long id);
}