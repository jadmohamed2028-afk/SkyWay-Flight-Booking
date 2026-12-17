import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { FlightsComponent } from './components/flights/flights.component';
import { BookingComponent } from './components/booking/booking.component';
import { MyBookingsComponent } from './components/my-bookings/my-bookings.component';
import { ContactComponent } from './components/contact/contact.component';
import { AdminComponent } from './components/admin/admin.component';
import { AdminLoginComponent } from './components/admin-login/admin-login.component';

import { AuthGuard } from './services/auth.guard';

const routes: Routes = [

  { path: '', component: HomeComponent },

  { path: 'flights', component: FlightsComponent },

  { path: 'booking', component: BookingComponent },

  { path: 'my-bookings', component: MyBookingsComponent },

  { path: 'contact', component: ContactComponent },

  { path: 'admin-login', component: AdminLoginComponent },

  { path: 'admin', component: AdminComponent, canActivate: [AuthGuard] },

  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }