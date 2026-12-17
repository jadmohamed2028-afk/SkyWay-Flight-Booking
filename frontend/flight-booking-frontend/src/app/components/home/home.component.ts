import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  from: string = '';
  to: string = '';
  date: string = '';

  constructor(private router: Router) { }

  searchFlights(): void {
    this.router.navigate(['/flights'], {
      queryParams: {
        from: this.from,
        to: this.to,
        date: this.date
      }
    });
  }
}