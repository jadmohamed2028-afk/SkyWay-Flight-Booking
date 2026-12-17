import { User } from './user.model';
import { Flight } from './flight.model';

export interface Booking {
  id?: number;
  bookingDate?: string;
  status?: string;
  user: User;
  flight: Flight;
}