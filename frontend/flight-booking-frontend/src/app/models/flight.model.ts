export interface Flight {
  id?: number;
  airline: string;
  fromCity: string;
  toCity: string;
  departureDate: string;
  price: number;
  availableSeats: number;
}