import { Component, OnInit } from '@angular/core';
import { FlightService } from '../../services/flight.service';
import { Flight } from '../../models/flight.model';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  flights: Flight[] = [];

  flight: Flight = this.emptyFlight();

  isEditing: boolean = false;
  message: string = '';
  errorMessage: string = '';

  constructor(private flightService: FlightService,
      private authService: AuthService,
  private router: Router
  ) { }

  ngOnInit(): void {
    this.loadFlights();
  }

  emptyFlight(): Flight {
    return {
      airline: '',
      fromCity: '',
      toCity: '',
      departureDate: '',
      price: 0,
      availableSeats: 0
    };
  }

  loadFlights(): void {

    this.flightService.getAllFlights().subscribe({

      next: data => {
        this.flights = data;
      },

      error: error => {
        this.errorMessage = 'Could not load flights.';
        console.log(error);
      }

    });

  }

  saveFlight(): void {

    this.message = '';
    this.errorMessage = '';

    if (this.isEditing && this.flight.id) {

      this.flightService.updateFlight(this.flight.id, this.flight).subscribe({

        next: () => {

          this.message = 'Flight updated successfully!';

          this.resetForm();
          this.loadFlights();

        },

        error: error => {

          this.errorMessage = 'Error updating flight.';
          console.log(error);

        }

      });

    } else {

      this.flightService.addFlight(this.flight).subscribe({

        next: () => {

          this.message = 'Flight added successfully!';

          this.resetForm();
          this.loadFlights();

        },

        error: error => {

          this.errorMessage = 'Error adding flight.';
          console.log(error);

        }

      });

    }

  }

  editFlight(flight: Flight): void {

    this.flight = {
      ...flight,
      departureDate: flight.departureDate.substring(0, 16)
    };

    this.isEditing = true;

    this.message = '';
    this.errorMessage = '';

    window.scrollTo(0, 0);

  }

  deleteFlight(id: number): void {

    if (!confirm('Are you sure you want to delete this flight?')) {
      return;
    }

    this.flightService.deleteFlight(id).subscribe({

      next: () => {

        this.message = 'Flight deleted successfully!';

        this.loadFlights();

        if (this.flight.id === id) {
          this.resetForm();
        }

      },

      error: error => {

        this.errorMessage = 'Could not delete flight.';
        console.log(error);

      }

    });

  }

  resetForm(): void {

    this.flight = this.emptyFlight();

    this.isEditing = false;

  }
logout(): void {
  this.authService.logout();
  this.router.navigate(['/admin-login']);
}
}