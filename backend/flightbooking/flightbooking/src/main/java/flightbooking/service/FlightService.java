package flightbooking.service;

import flightbooking.model.Flight;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface FlightService {

    Flight addFlight(Flight flight);

    List<Flight> getAllFlights();

    Optional<Flight> getFlightById(Long id);

    Flight updateFlight(Long id, Flight flight);

    void deleteFlight(Long id);

    List<Flight> searchFlights(String from, String to, LocalDate date);
}