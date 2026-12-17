import { Component, OnInit } from '@angular/core';

import { BookingService } from '../../services/booking.service';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-my-bookings',
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css']
})
export class MyBookingsComponent implements OnInit {

  bookings: Booking[] = [];

  constructor(private bookingService: BookingService) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {

    this.bookingService.getAllBookings().subscribe({

      next: data => this.bookings = data,

      error: error => console.log('Error loading bookings:', error)

    });

  }

  cancelBooking(id: number): void {

    if (!confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    this.bookingService.deleteBooking(id).subscribe({

      next: () => {

        alert('Booking cancelled successfully.');

        this.loadBookings();

      },

      error: error => console.log('Error cancelling booking:', error)

    });

  }

}