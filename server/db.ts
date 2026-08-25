import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { IUser, IAirport, IFlight, IBooking, IPayment, ISeat } from './types.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export interface IDatabase {
  users: IUser[];
  airports: IAirport[];
  flights: IFlight[];
  bookings: IBooking[];
  payments: IPayment[];
}

let dbData: IDatabase = {
  users: [],
  airports: [],
  flights: [],
  bookings: [],
  payments: [],
};

function generateSeatMap(economyCount: number = 32, businessCount: number = 8): ISeat[] {
  const seats: ISeat[] = [];
  const letters = ['A', 'B', 'C', 'D'];
  
  // Business rows (1 to 2)
  let row = 1;
  const businessRows = Math.ceil(businessCount / 4);
  for (let r = 1; r <= businessRows; r++) {
    for (const letter of letters) {
      const isOccupied = Math.random() < 0.25;
      seats.push({
        seatNumber: `${r}${letter}`,
        class: 'business',
        price: 80,
        isOccupied,
        isPremium: true,
      });
    }
    row = r + 1;
  }

  // Economy rows (3 to 10+)
  const economyRows = Math.ceil(economyCount / 4);
  for (let r = row; r < row + economyRows; r++) {
    for (const letter of letters) {
      const isOccupied = Math.random() < 0.35;
      const isPremium = r === row || r === row + 3; // Exit rows / front economy
      seats.push({
        seatNumber: `${r}${letter}`,
        class: 'economy',
        price: isPremium ? 25 : 0,
        isOccupied,
        isPremium,
      });
    }
  }

  return seats;
}

export async function initDatabase(): Promise<void> {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf-8');
      dbData = JSON.parse(content);
      // If db has users and flights, return
      if (dbData.users && dbData.users.length > 0 && dbData.flights && dbData.flights.length > 0) {
        console.log(`[FlyGo DB] Loaded existing database with ${dbData.flights.length} flights, ${dbData.users.length} users, and ${dbData.bookings.length} bookings.`);
        return;
      }
    }

    console.log('[FlyGo DB] Seeding initial database with sample flights, airports, users & bookings...');
    await seedInitialData();
  } catch (error) {
    console.error('[FlyGo DB] Error initializing DB, fallback to seed:', error);
    await seedInitialData();
  }
}

export function saveDatabase(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2), 'utf-8');
  } catch (error) {
    console.error('[FlyGo DB] Failed to persist data to disk:', error);
  }
}

async function seedInitialData(): Promise<void> {
  const adminPasswordHash = await bcrypt.hash('admin12345', 10);
  const userPasswordHash = await bcrypt.hash('user12345', 10);
  const genericPasswordHash = await bcrypt.hash('password123', 10);

  const initialAirports: IAirport[] = [
    {
      _id: 'apt_tas',
      name: 'Islam Karimov Tashkent International Airport',
      code: 'TAS',
      city: 'Tashkent',
      country: 'Uzbekistan',
      terminal: 'Terminal 2 (International)',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_ist',
      name: 'Istanbul International Airport',
      code: 'IST',
      city: 'Istanbul',
      country: 'Turkey',
      terminal: 'Main Terminal',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_dxb',
      name: 'Dubai International Airport',
      code: 'DXB',
      city: 'Dubai',
      country: 'United Arab Emirates',
      terminal: 'Terminal 3',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_svo',
      name: 'Sheremetyevo Alexander S. Pushkin International Airport',
      code: 'SVO',
      city: 'Moscow',
      country: 'Russia',
      terminal: 'Terminal C',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_icn',
      name: 'Incheon International Airport',
      code: 'ICN',
      city: 'Seoul',
      country: 'South Korea',
      terminal: 'Terminal 1',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_lhr',
      name: 'London Heathrow Airport',
      code: 'LHR',
      city: 'London',
      country: 'United Kingdom',
      terminal: 'Terminal 4',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_fra',
      name: 'Frankfurt am Main Airport',
      code: 'FRA',
      city: 'Frankfurt',
      country: 'Germany',
      terminal: 'Terminal 1',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'apt_jfk',
      name: 'John F. Kennedy International Airport',
      code: 'JFK',
      city: 'New York',
      country: 'United States',
      terminal: 'Terminal 7',
      createdAt: new Date().toISOString(),
    },
  ];

  const initialUsers: IUser[] = [
    {
      _id: 'usr_admin',
      name: 'FlyGo Administrator',
      email: 'admin@flygo.com',
      password: adminPasswordHash,
      phone: '+1 (555) 019-2831',
      passportNumber: 'AB9823412',
      nationality: 'Uzbekistan',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    },
    {
      _id: 'usr_demo',
      name: 'Abduqodir Husanov',
      email: 'user@flygo.com',
      password: userPasswordHash,
      phone: '+998 90 123 45 67',
      passportNumber: 'FA1284903',
      nationality: 'Uzbekistan',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
    },
    {
      _id: 'usr_3',
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@example.com',
      password: genericPasswordHash,
      phone: '+44 7911 123456',
      passportNumber: 'GB4490123',
      nationality: 'United Kingdom',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
    },
    {
      _id: 'usr_4',
      name: 'Emir Demir',
      email: 'emir.demir@example.com',
      password: genericPasswordHash,
      phone: '+90 532 987 6543',
      passportNumber: 'TR8823190',
      nationality: 'Turkey',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
    },
    {
      _id: 'usr_5',
      name: 'Elena Rostova',
      email: 'elena.rostova@example.com',
      password: genericPasswordHash,
      phone: '+7 916 555 4321',
      passportNumber: 'RU7198234',
      nationality: 'Russia',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    },
  ];

  // Helper date generators for current / upcoming flight days
  const today = new Date();
  const formatDate = (offsetDays: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
  };

  const initialFlights: IFlight[] = [
    {
      _id: 'flt_1',
      airline: 'Uzbekistan Airways',
      flightNumber: 'HY-271',
      aircraft: 'Boeing 787-8 Dreamliner',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'IST', city: 'Istanbul', airportName: 'Istanbul Airport', country: 'Turkey', terminal: 'Main' },
      departureDate: formatDate(1),
      departureTime: '08:30',
      arrivalDate: formatDate(1),
      arrivalTime: '11:45',
      duration: '5h 15m',
      durationMinutes: 315,
      stops: 0,
      price: 320,
      businessPrice: 780,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 26,
      baggage: '32kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    },
    {
      _id: 'flt_2',
      airline: 'Turkish Airlines',
      flightNumber: 'TK-369',
      aircraft: 'Airbus A350-900',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'IST', city: 'Istanbul', airportName: 'Istanbul Airport', country: 'Turkey', terminal: 'Main' },
      departureDate: formatDate(1),
      departureTime: '17:40',
      arrivalDate: formatDate(1),
      arrivalTime: '21:05',
      duration: '5h 25m',
      durationMinutes: 325,
      stops: 0,
      price: 360,
      businessPrice: 890,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 22,
      baggage: '30kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 9 * 86400000).toISOString(),
    },
    {
      _id: 'flt_3',
      airline: 'Emirates',
      flightNumber: 'EK-752',
      aircraft: 'Boeing 777-300ER',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'DXB', city: 'Dubai', airportName: 'Dubai Intl Airport', country: 'UAE', terminal: 'T3' },
      departureDate: formatDate(1),
      departureTime: '04:15',
      arrivalDate: formatDate(1),
      arrivalTime: '07:00',
      duration: '3h 45m',
      durationMinutes: 225,
      stops: 0,
      price: 290,
      businessPrice: 740,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 19,
      baggage: '30kg check-in + 7kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 8 * 86400000).toISOString(),
    },
    {
      _id: 'flt_4',
      airline: 'Flydubai',
      flightNumber: 'FZ-1942',
      aircraft: 'Boeing 737 MAX 8',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'DXB', city: 'Dubai', airportName: 'Dubai Intl Airport', country: 'UAE', terminal: 'T2' },
      departureDate: formatDate(2),
      departureTime: '13:50',
      arrivalDate: formatDate(2),
      arrivalTime: '16:30',
      duration: '3h 40m',
      durationMinutes: 220,
      stops: 0,
      price: 245,
      businessPrice: 620,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 30,
      baggage: '20kg check-in + 7kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
    {
      _id: 'flt_5',
      airline: 'Aeroflot',
      flightNumber: 'SU-1871',
      aircraft: 'Airbus A330-300',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'SVO', city: 'Moscow', airportName: 'Sheremetyevo Airport', country: 'Russia', terminal: 'TC' },
      departureDate: formatDate(1),
      departureTime: '06:00',
      arrivalDate: formatDate(1),
      arrivalTime: '08:20',
      duration: '4h 20m',
      durationMinutes: 260,
      stops: 0,
      price: 210,
      businessPrice: 560,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 25,
      baggage: '23kg check-in + 10kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    },
    {
      _id: 'flt_6',
      airline: 'Korean Air',
      flightNumber: 'KE-942',
      aircraft: 'Boeing 777-200ER',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'ICN', city: 'Seoul', airportName: 'Incheon Airport', country: 'South Korea', terminal: 'T1' },
      departureDate: formatDate(2),
      departureTime: '21:20',
      arrivalDate: formatDate(3),
      arrivalTime: '07:35',
      duration: '6h 15m',
      durationMinutes: 375,
      stops: 0,
      price: 490,
      businessPrice: 1180,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 18,
      baggage: '23kg check-in + 10kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    },
    {
      _id: 'flt_7',
      airline: 'Uzbekistan Airways',
      flightNumber: 'HY-201',
      aircraft: 'Boeing 787-8 Dreamliner',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'LHR', city: 'London', airportName: 'Heathrow Airport', country: 'United Kingdom', terminal: 'T4' },
      departureDate: formatDate(3),
      departureTime: '11:10',
      arrivalDate: formatDate(3),
      arrivalTime: '15:20',
      duration: '7h 10m',
      durationMinutes: 430,
      stops: 0,
      price: 520,
      businessPrice: 1350,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 21,
      baggage: '32kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    },
    {
      _id: 'flt_8',
      airline: 'Turkish Airlines',
      flightNumber: 'TK-1985',
      aircraft: 'Boeing 737-800',
      from: { code: 'IST', city: 'Istanbul', airportName: 'Istanbul Airport', country: 'Turkey', terminal: 'Main' },
      to: { code: 'LHR', city: 'London', airportName: 'Heathrow Airport', country: 'United Kingdom', terminal: 'T2' },
      departureDate: formatDate(1),
      departureTime: '09:15',
      arrivalDate: formatDate(1),
      arrivalTime: '11:30',
      duration: '4h 15m',
      durationMinutes: 255,
      stops: 0,
      price: 210,
      businessPrice: 590,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 28,
      baggage: '23kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    },
    {
      _id: 'flt_9',
      airline: 'Emirates',
      flightNumber: 'EK-001',
      aircraft: 'Airbus A380-800',
      from: { code: 'DXB', city: 'Dubai', airportName: 'Dubai Intl Airport', country: 'UAE', terminal: 'T3' },
      to: { code: 'LHR', city: 'London', airportName: 'Heathrow Airport', country: 'United Kingdom', terminal: 'T3' },
      departureDate: formatDate(2),
      departureTime: '07:45',
      arrivalDate: formatDate(2),
      arrivalTime: '12:25',
      duration: '7h 40m',
      durationMinutes: 460,
      stops: 0,
      price: 450,
      businessPrice: 1450,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 15,
      baggage: '30kg check-in + 7kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    },
    {
      _id: 'flt_10',
      airline: 'Turkish Airlines',
      flightNumber: 'TK-760',
      aircraft: 'Airbus A330-200',
      from: { code: 'IST', city: 'Istanbul', airportName: 'Istanbul Airport', country: 'Turkey', terminal: 'Main' },
      to: { code: 'DXB', city: 'Dubai', airportName: 'Dubai Intl Airport', country: 'UAE', terminal: 'T1' },
      departureDate: formatDate(2),
      departureTime: '20:10',
      arrivalDate: formatDate(3),
      arrivalTime: '01:50',
      duration: '4h 40m',
      durationMinutes: 280,
      stops: 0,
      price: 280,
      businessPrice: 720,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 24,
      baggage: '30kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
    {
      _id: 'flt_11',
      airline: 'Lufthansa',
      flightNumber: 'LH-440',
      aircraft: 'Airbus A350-900',
      from: { code: 'FRA', city: 'Frankfurt', airportName: 'Frankfurt Airport', country: 'Germany', terminal: 'T1' },
      to: { code: 'JFK', city: 'New York', airportName: 'JFK Airport', country: 'USA', terminal: 'T1' },
      departureDate: formatDate(3),
      departureTime: '13:30',
      arrivalDate: formatDate(3),
      arrivalTime: '16:15',
      duration: '8h 45m',
      durationMinutes: 525,
      stops: 0,
      price: 680,
      businessPrice: 1980,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 16,
      baggage: '23kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
    {
      _id: 'flt_12',
      airline: 'British Airways',
      flightNumber: 'BA-118',
      aircraft: 'Boeing 777-200',
      from: { code: 'LHR', city: 'London', airportName: 'Heathrow Airport', country: 'United Kingdom', terminal: 'T5' },
      to: { code: 'JFK', city: 'New York', airportName: 'JFK Airport', country: 'USA', terminal: 'T7' },
      departureDate: formatDate(2),
      departureTime: '16:00',
      arrivalDate: formatDate(2),
      arrivalTime: '19:10',
      duration: '8h 10m',
      durationMinutes: 490,
      stops: 0,
      price: 610,
      businessPrice: 1820,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 22,
      baggage: '23kg check-in + 10kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    },
    {
      _id: 'flt_13',
      airline: 'Uzbekistan Airways',
      flightNumber: 'HY-231',
      aircraft: 'Airbus A321neo',
      from: { code: 'TAS', city: 'Tashkent', airportName: 'Tashkent Intl Airport', country: 'Uzbekistan', terminal: 'T2' },
      to: { code: 'FRA', city: 'Frankfurt', airportName: 'Frankfurt Airport', country: 'Germany', terminal: 'T1' },
      departureDate: formatDate(4),
      departureTime: '05:45',
      arrivalDate: formatDate(4),
      arrivalTime: '09:20',
      duration: '6h 35m',
      durationMinutes: 395,
      stops: 0,
      price: 440,
      businessPrice: 1100,
      economySeats: 32,
      businessSeats: 8,
      availableSeats: 27,
      baggage: '32kg check-in + 8kg cabin',
      status: 'scheduled',
      seats: generateSeatMap(32, 8),
      createdAt: new Date().toISOString(),
    }
  ];

  // Seed sample initial bookings
  const initialBookings: IBooking[] = [
    {
      _id: 'bk_1',
      bookingNumber: 'FG-829341',
      userId: 'usr_demo',
      flightId: 'flt_1',
      flight: initialFlights[0],
      passengers: [
        {
          firstName: 'Abduqodir',
          lastName: 'Husanov',
          dateOfBirth: '1999-05-14',
          passportNumber: 'FA1284903',
          nationality: 'Uzbekistan',
          email: 'user@flygo.com',
          phone: '+998 90 123 45 67',
          mealPreference: 'Standard Meal',
          extraLuggage: false,
        }
      ],
      selectedSeats: ['4A'],
      flightClass: 'economy',
      baggage: '32kg check-in + 8kg cabin',
      basePrice: 320,
      seatFee: 25,
      taxFee: 32,
      totalPrice: 377,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      status: 'Confirmed',
      qrCodeData: 'FLYGO-BK-FG-829341-HY271-TAS-IST-4A',
      createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    },
    {
      _id: 'bk_2',
      bookingNumber: 'FG-519204',
      userId: 'usr_demo',
      flightId: 'flt_3',
      flight: initialFlights[2],
      passengers: [
        {
          firstName: 'Abduqodir',
          lastName: 'Husanov',
          dateOfBirth: '1999-05-14',
          passportNumber: 'FA1284903',
          nationality: 'Uzbekistan',
          email: 'user@flygo.com',
          phone: '+998 90 123 45 67',
          mealPreference: 'Halal Meal',
          extraLuggage: true,
        }
      ],
      selectedSeats: ['1B'],
      flightClass: 'business',
      baggage: '30kg check-in + 7kg cabin',
      basePrice: 740,
      seatFee: 80,
      taxFee: 65,
      totalPrice: 885,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      status: 'Confirmed',
      qrCodeData: 'FLYGO-BK-FG-519204-EK752-TAS-DXB-1B',
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
    {
      _id: 'bk_3',
      bookingNumber: 'FG-338190',
      userId: 'usr_3',
      flightId: 'flt_8',
      flight: initialFlights[7],
      passengers: [
        {
          firstName: 'Sarah',
          lastName: 'Jenkins',
          dateOfBirth: '1992-11-20',
          passportNumber: 'GB4490123',
          nationality: 'United Kingdom',
          email: 'sarah.jenkins@example.com',
          phone: '+44 7911 123456',
          mealPreference: 'Vegetarian Meal',
          extraLuggage: false,
        }
      ],
      selectedSeats: ['5C'],
      flightClass: 'economy',
      baggage: '23kg check-in + 8kg cabin',
      basePrice: 210,
      seatFee: 0,
      taxFee: 25,
      totalPrice: 235,
      paymentMethod: 'Debit Card',
      paymentStatus: 'paid',
      status: 'Completed',
      qrCodeData: 'FLYGO-BK-FG-338190-TK1985-IST-LHR-5C',
      createdAt: new Date(Date.now() - 12 * 86400000).toISOString(),
    },
    {
      _id: 'bk_4',
      bookingNumber: 'FG-910245',
      userId: 'usr_4',
      flightId: 'flt_2',
      flight: initialFlights[1],
      passengers: [
        {
          firstName: 'Emir',
          lastName: 'Demir',
          dateOfBirth: '1988-03-09',
          passportNumber: 'TR8823190',
          nationality: 'Turkey',
          email: 'emir.demir@example.com',
          phone: '+90 532 987 6543',
          mealPreference: 'Standard Meal',
          extraLuggage: false,
        }
      ],
      selectedSeats: ['6D'],
      flightClass: 'economy',
      baggage: '30kg check-in + 8kg cabin',
      basePrice: 360,
      seatFee: 0,
      taxFee: 35,
      totalPrice: 395,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      status: 'Confirmed',
      qrCodeData: 'FLYGO-BK-FG-910245-TK369-TAS-IST-6D',
      createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    },
    {
      _id: 'bk_5',
      bookingNumber: 'FG-448201',
      userId: 'usr_5',
      flightId: 'flt_5',
      flight: initialFlights[4],
      passengers: [
        {
          firstName: 'Elena',
          lastName: 'Rostova',
          dateOfBirth: '1995-08-17',
          passportNumber: 'RU7198234',
          nationality: 'Russia',
          email: 'elena.rostova@example.com',
          phone: '+7 916 555 4321',
          mealPreference: 'Standard Meal',
          extraLuggage: false,
        }
      ],
      selectedSeats: ['7A'],
      flightClass: 'economy',
      baggage: '23kg check-in + 10kg cabin',
      basePrice: 210,
      seatFee: 0,
      taxFee: 20,
      totalPrice: 230,
      paymentMethod: 'Credit Card',
      paymentStatus: 'paid',
      status: 'Cancelled',
      qrCodeData: 'FLYGO-BK-FG-448201-SU1871-TAS-SVO-7A',
      createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    }
  ];

  const initialPayments: IPayment[] = initialBookings.map((b) => ({
    _id: `pay_${b._id}`,
    bookingId: b._id,
    bookingNumber: b.bookingNumber,
    userId: b.userId,
    amount: b.totalPrice,
    currency: 'USD',
    cardLast4: '4242',
    cardHolder: b.passengers[0] ? `${b.passengers[0].firstName} ${b.passengers[0].lastName}` : 'Traveler',
    status: b.status === 'Cancelled' ? 'refunded' : 'success',
    createdAt: b.createdAt,
  }));

  dbData = {
    users: initialUsers,
    airports: initialAirports,
    flights: initialFlights,
    bookings: initialBookings,
    payments: initialPayments,
  };

  saveDatabase();
}

// Database helper functions (Mongoose-style)
export const db = {
  // USERS
  users: {
    find: (filter?: Partial<IUser>) => {
      if (!filter) return dbData.users;
      return dbData.users.filter((u) => {
        return Object.entries(filter).every(([key, val]) => (u as any)[key] === val);
      });
    },
    findById: (id: string) => dbData.users.find((u) => u._id === id),
    findOne: (filter: (u: IUser) => boolean) => dbData.users.find(filter),
    create: (user: Omit<IUser, '_id' | 'createdAt'> & { _id?: string; createdAt?: string }): IUser => {
      const newUser: IUser = {
        _id: user._id || `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        createdAt: user.createdAt || new Date().toISOString(),
        ...user,
      };
      dbData.users.push(newUser);
      saveDatabase();
      return newUser;
    },
    findByIdAndUpdate: (id: string, updates: Partial<IUser>): IUser | null => {
      const index = dbData.users.findIndex((u) => u._id === id);
      if (index === -1) return null;
      dbData.users[index] = { ...dbData.users[index], ...updates, updatedAt: new Date().toISOString() };
      saveDatabase();
      return dbData.users[index];
    },
    findByIdAndDelete: (id: string): boolean => {
      const initialLength = dbData.users.length;
      dbData.users = dbData.users.filter((u) => u._id !== id);
      const deleted = dbData.users.length < initialLength;
      if (deleted) saveDatabase();
      return deleted;
    },
  },

  // AIRPORTS
  airports: {
    find: () => dbData.airports,
    findById: (id: string) => dbData.airports.find((a) => a._id === id),
    findByCode: (code: string) => dbData.airports.find((a) => a.code.toUpperCase() === code.toUpperCase()),
    create: (airport: Omit<IAirport, '_id' | 'createdAt'>): IAirport => {
      const newAirport: IAirport = {
        _id: `apt_${airport.code.toLowerCase()}_${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
        ...airport,
      };
      dbData.airports.push(newAirport);
      saveDatabase();
      return newAirport;
    },
    findByIdAndUpdate: (id: string, updates: Partial<IAirport>): IAirport | null => {
      const index = dbData.airports.findIndex((a) => a._id === id);
      if (index === -1) return null;
      dbData.airports[index] = { ...dbData.airports[index], ...updates };
      saveDatabase();
      return dbData.airports[index];
    },
    findByIdAndDelete: (id: string): boolean => {
      const initialLength = dbData.airports.length;
      dbData.airports = dbData.airports.filter((a) => a._id !== id);
      const deleted = dbData.airports.length < initialLength;
      if (deleted) saveDatabase();
      return deleted;
    },
  },

  // FLIGHTS
  flights: {
    find: (filterFn?: (f: IFlight) => boolean) => {
      if (!filterFn) return dbData.flights;
      return dbData.flights.filter(filterFn);
    },
    findById: (id: string) => dbData.flights.find((f) => f._id === id),
    create: (flightData: Omit<IFlight, '_id' | 'createdAt' | 'seats'> & { seats?: ISeat[] }): IFlight => {
      const seats = flightData.seats || generateSeatMap(flightData.economySeats || 32, flightData.businessSeats || 8);
      const newFlight: IFlight = {
        _id: `flt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        createdAt: new Date().toISOString(),
        ...flightData,
        seats,
      };
      dbData.flights.push(newFlight);
      saveDatabase();
      return newFlight;
    },
    findByIdAndUpdate: (id: string, updates: Partial<IFlight>): IFlight | null => {
      const index = dbData.flights.findIndex((f) => f._id === id);
      if (index === -1) return null;
      dbData.flights[index] = { ...dbData.flights[index], ...updates };
      saveDatabase();
      return dbData.flights[index];
    },
    findByIdAndDelete: (id: string): boolean => {
      const initialLength = dbData.flights.length;
      dbData.flights = dbData.flights.filter((f) => f._id !== id);
      const deleted = dbData.flights.length < initialLength;
      if (deleted) saveDatabase();
      return deleted;
    },
  },

  // BOOKINGS
  bookings: {
    find: (filterFn?: (b: IBooking) => boolean) => {
      if (!filterFn) return dbData.bookings;
      return dbData.bookings.filter(filterFn);
    },
    findById: (id: string) => dbData.bookings.find((b) => b._id === id),
    findByBookingNumber: (num: string) => dbData.bookings.find((b) => b.bookingNumber.toUpperCase() === num.toUpperCase()),
    findByUserId: (userId: string) => dbData.bookings.filter((b) => b.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    create: (bookingData: Omit<IBooking, '_id' | 'createdAt'>): IBooking => {
      const newBooking: IBooking = {
        _id: `bk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        createdAt: new Date().toISOString(),
        ...bookingData,
      };
      dbData.bookings.unshift(newBooking);

      // Mark selected seats on the flight as occupied
      const flight = dbData.flights.find((f) => f._id === bookingData.flightId);
      if (flight && flight.seats) {
        flight.seats = flight.seats.map((seat) => {
          if (bookingData.selectedSeats.includes(seat.seatNumber)) {
            return { ...seat, isOccupied: true };
          }
          return seat;
        });
        flight.availableSeats = Math.max(0, flight.availableSeats - bookingData.selectedSeats.length);
      }

      saveDatabase();
      return newBooking;
    },
    findByIdAndUpdate: (id: string, updates: Partial<IBooking>): IBooking | null => {
      const index = dbData.bookings.findIndex((b) => b._id === id);
      if (index === -1) return null;
      dbData.bookings[index] = { ...dbData.bookings[index], ...updates };
      saveDatabase();
      return dbData.bookings[index];
    },
  },

  // PAYMENTS
  payments: {
    find: () => dbData.payments,
    create: (paymentData: Omit<IPayment, '_id' | 'createdAt'>): IPayment => {
      const newPayment: IPayment = {
        _id: `pay_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        createdAt: new Date().toISOString(),
        ...paymentData,
      };
      dbData.payments.push(newPayment);
      saveDatabase();
      return newPayment;
    },
  },
};
