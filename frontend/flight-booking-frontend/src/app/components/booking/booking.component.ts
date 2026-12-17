import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FlightService } from '../../services/flight.service';
import { UserService } from '../../services/user.service';
import { BookingService } from '../../services/booking.service';

import { Flight } from '../../models/flight.model';
import { User } from '../../models/user.model';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {

  flight?: Flight;

  fullName: string = '';
  email: string = '';
  phone: string = '';

  message: string = '';
  loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private flightService: FlightService,
    private userService: UserService,
    private bookingService: BookingService
  ) { }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {

      const flightId = Number(params['flightId']);

      if (flightId) {

        this.flightService.getFlightById(flightId).subscribe({
          next: data => this.flight = data,
          error: () => this.message = 'Flight not found.'
        });

      } else {
        this.message = 'Please select a flight first.';
      }

    });

  }

  confirmBooking(): void {

    if (!this.flight || !this.flight.id) {
      this.message = 'Please select a valid flight.';
      return;
    }

    if (this.flight.availableSeats <= 0) {
      this.message = 'No available seats.';
      return;
    }

    this.loading = true;
    this.message = '';

    const user: User = {
      fullName: this.fullName,
      email: this.email,
      phone: this.phone
    };

    this.userService.addUser(user).subscribe({

      next: savedUser => {

        const booking = {
          user: { id: savedUser.id },
          flight: { id: this.flight!.id }
        } as Booking;

        this.bookingService.addBooking(booking).subscribe({

          next: () => {

            alert('Booking completed successfully!');

            this.router.navigate(['/my-bookings']);

          },

          error: error => {

            this.message = 'Booking failed. Please try again.';
            this.loading = false;

            console.log(error);

          }

        });

      },

      error: error => {

        this.message = 'Could not save passenger information.';
        this.loading = false;

        console.log(error);

      }

    });

  }

}