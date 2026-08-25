export type UserRole = 'user' | 'admin';
export type UserStatus = 'active' | 'blocked';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string; // bcrypt hash
  phone?: string;
  passportNumber?: string;
  nationality?: string;
  role: UserRole;
  avatar?: string;
  status: UserStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface IAirport {
  _id: string;
  name: string;
  code: string; // TAS, IST, DXB, etc.
  city: string;
  country: string;
  terminal?: string;
  createdAt: string;
}

export type FlightClass = 'economy' | 'business' | 'first';
export type FlightStatus = 'scheduled' | 'boarding' | 'departed' | 'delayed' | 'cancelled' | 'completed';

export interface ISeat {
  seatNumber: string; // e.g. "1A", "12C"
  class: FlightClass;
  price: number;
  isOccupied: boolean;
  isPremium?: boolean;
}

export interface IFlight {
  _id: string;
  airline: string;
  flightNumber: string;
  aircraft?: string;
  from: {
    code: string;
    city: string;
    airportName: string;
    country: string;
    terminal?: string;
  };
  to: {
    code: string;
    city: string;
    airportName: string;
    country: string;
    terminal?: string;
  };
  departureDate: string; // YYYY-MM-DD
  departureTime: string; // HH:mm
  arrivalDate: string;   // YYYY-MM-DD
  arrivalTime: string;   // HH:mm
  duration: string;      // e.g. "4h 45m"
  durationMinutes: number;
  stops: number;         // 0 for direct, 1 for 1 stop
  stopCity?: string;
  price: number;         // Base Economy Price
  businessPrice: number; // Business Price
  economySeats: number;
  businessSeats: number;
  availableSeats: number;
  baggage: string;       // e.g. "23kg check-in + 7kg cabin"
  status: FlightStatus;
  seats: ISeat[];
  createdAt: string;
}

export interface IPassenger {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passportNumber: string;
  nationality?: string;
  email: string;
  phone: string;
  mealPreference?: string;
  extraLuggage?: boolean;
}

export type BookingStatus = 'Confirmed' | 'Cancelled' | 'Completed';

export interface IBooking {
  _id: string;
  bookingNumber: string; // e.g. "FG-829341"
  userId: string;
  flightId: string;
  flight: IFlight;
  passengers: IPassenger[];
  selectedSeats: string[]; // e.g. ["4A"]
  flightClass: FlightClass;
  baggage: string;
  basePrice: number;
  seatFee: number;
  taxFee: number;
  totalPrice: number;
  paymentMethod: string;
  paymentStatus: 'paid' | 'refunded';
  status: BookingStatus;
  qrCodeData?: string;
  createdAt: string;
}

export interface IPayment {
  _id: string;
  bookingId: string;
  bookingNumber: string;
  userId: string;
  amount: number;
  currency: string;
  cardLast4: string;
  cardHolder: string;
  status: 'success' | 'refunded';
  createdAt: string;
}
