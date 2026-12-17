import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-flights',
  templateUrl: './flights.component.html',
  styleUrls: ['./flights.component.css']
})
export class FlightsComponent implements OnInit {

  flights: Flight[] = [];

 constructor(
  private flightService: FlightService,
  private route: ActivatedRoute,
  private router: Router
) { }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {

      const from = params['from'];
      const to = params['to'];
      const date = params['date'];

      if (from && to && date) {
        this.searchFlights(from, to, date);
      } else {
        this.getFlights();
      }

    });

  }

  getFlights(): void {

    this.flightService.getAllFlights().subscribe({
      next: (data) => {
        this.flights = data;
      },
      error: (error) => {
        console.log('Error loading flights:', error);
      }
    });

  }

  searchFlights(from: string, to: string, date: string): void {

    this.flightService.searchFlights(from, to, date).subscribe({
      next: (data) => {
        this.flights = data;
      },
      error: (error) => {
        console.log('Error searching flights:', error);
      }
    });

  }
bookFlight(id: number): void {
  this.router.navigate(['/booking'], {
    queryParams: { flightId: id }
  });
}
}