package flightbooking.service;

import flightbooking.model.Flight;
import flightbooking.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class FlightServiceImpl implements FlightService {

    @Autowired
    private FlightRepository flightRepository;

    @Override
    public Flight addFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    @Override
    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    @Override
    public Optional<Flight> getFlightById(Long id) {
        return flightRepository.findById(id);
    }

    @Override
    public Flight updateFlight(Long id, Flight flight) {

        Flight oldFlight = flightRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        oldFlight.setAirline(flight.getAirline());
        oldFlight.setFromCity(flight.getFromCity());
        oldFlight.setToCity(flight.getToCity());
        oldFlight.setDepartureDate(flight.getDepartureDate());
        oldFlight.setPrice(flight.getPrice());
        oldFlight.setAvailableSeats(flight.getAvailableSeats());

        return flightRepository.save(oldFlight);
    }

    @Override
    public void deleteFlight(Long id) {
        flightRepository.deleteById(id);
    }

    @Override
    public List<Flight> searchFlights(String from, String to, LocalDate date) {

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();

        return flightRepository
                .findByFromCityIgnoreCaseAndToCityIgnoreCaseAndDepartureDateBetween(
                        from, to, start, end
                );
    }
}