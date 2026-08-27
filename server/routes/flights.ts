import { Router, Request, Response } from 'express';
import { db } from '../db';
import { authMiddleware, adminMiddleware, AuthenticatedRequest } from '../middleware/auth';
import { IFlight } from '../types';

const router = Router();

// GET /api/flights - Search & list flights with filters & sorting
router.get('/', (req: Request, res: Response) => {
  try {
    const {
      from,
      to,
      departureDate,
      passengers,
      flightClass,
      minPrice,
      maxPrice,
      airline,
      stops,
      sortBy,
    } = req.query;

    let results = db.flights.find();

    // Filter by Origin / From (code, city, or airport name)
    if (from && typeof from === 'string' && from.trim() !== '') {
      const q = from.toLowerCase().trim();
      results = results.filter(
        (f) =>
          f.from.code.toLowerCase().includes(q) ||
          f.from.city.toLowerCase().includes(q) ||
          f.from.airportName.toLowerCase().includes(q)
      );
    }

    // Filter by Destination / To (code, city, or airport name)
    if (to && typeof to === 'string' && to.trim() !== '') {
      const q = to.toLowerCase().trim();
      results = results.filter(
        (f) =>
          f.to.code.toLowerCase().includes(q) ||
          f.to.city.toLowerCase().includes(q) ||
          f.to.airportName.toLowerCase().includes(q)
      );
    }

    // Filter by departure date
    if (departureDate && typeof departureDate === 'string' && departureDate.trim() !== '') {
      results = results.filter((f) => f.departureDate === departureDate.trim());
    }

    // Filter by required passenger seats
    if (passengers) {
      const count = parseInt(passengers as string, 10);
      if (!isNaN(count)) {
        results = results.filter((f) => f.availableSeats >= count);
      }
    }

    // Filter by min / max price
    if (minPrice) {
      const min = parseFloat(minPrice as string);
      if (!isNaN(min)) {
        results = results.filter((f) => (flightClass === 'business' ? f.businessPrice >= min : f.price >= min));
      }
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice as string);
      if (!isNaN(max)) {
        results = results.filter((f) => (flightClass === 'business' ? f.businessPrice <= max : f.price <= max));
      }
    }

    // Filter by Airline (single or comma-separated)
    if (airline && typeof airline === 'string' && airline.trim() !== '') {
      const airlines = airline.split(',').map((a) => a.trim().toLowerCase());
      results = results.filter((f) => airlines.includes(f.airline.toLowerCase()));
    }

    // Filter by Stops (0 = direct, 1 = 1 stop)
    if (stops !== undefined && stops !== '') {
      const stopsNum = parseInt(stops as string, 10);
      if (!isNaN(stopsNum)) {
        results = results.filter((f) => f.stops === stopsNum);
      }
    }

    // Sorting
    if (sortBy === 'cheapest') {
      results.sort((a, b) => (flightClass === 'business' ? a.businessPrice - b.businessPrice : a.price - b.price));
    } else if (sortBy === 'fastest') {
      results.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else if (sortBy === 'earliest') {
      results.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    } else {
      // Default: sort by departure date & time
      results.sort((a, b) => `${a.departureDate} ${a.departureTime}`.localeCompare(`${b.departureDate} ${b.departureTime}`));
    }

    return res.json({
      success: true,
      count: results.length,
      flights: results,
    });
  } catch (error) {
    console.error('Fetch flights error:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch flights.' });
  }
});

// GET /api/flights/featured - Popular routes
router.get('/featured', (req: Request, res: Response) => {
  try {
    const all = db.flights.find();
    // Return first 6 diverse flights
    const featured = all.slice(0, 6);
    return res.json({ success: true, flights: featured });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch featured flights.' });
  }
});

// GET /api/flights/:id - Single flight details
router.get('/:id', (req: Request, res: Response) => {
  try {
    const flight = db.flights.findById(req.params.id);
    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found.' });
    }
    return res.json({ success: true, flight });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch flight.' });
  }
});

// POST /api/flights - Admin create flight
router.post('/', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      airline,
      flightNumber,
      aircraft,
      from,
      to,
      departureDate,
      departureTime,
      arrivalDate,
      arrivalTime,
      duration,
      durationMinutes,
      stops,
      stopCity,
      price,
      businessPrice,
      economySeats,
      businessSeats,
      baggage,
      status,
    } = req.body;

    if (!airline || !flightNumber || !from || !to || !departureDate || !departureTime || !price) {
      return res.status(400).json({ success: false, message: 'Missing required flight information.' });
    }

    const econSeatsCount = parseInt(economySeats || '32', 10);
    const busSeatsCount = parseInt(businessSeats || '8', 10);
    const basePrice = parseFloat(price);
    const bPrice = businessPrice ? parseFloat(businessPrice) : basePrice * 2.4;

    const newFlight = db.flights.create({
      airline,
      flightNumber,
      aircraft: aircraft || 'Boeing 787 Dreamliner',
      from,
      to,
      departureDate,
      departureTime,
      arrivalDate: arrivalDate || departureDate,
      arrivalTime: arrivalTime || '12:00',
      duration: duration || '4h 30m',
      durationMinutes: durationMinutes || 270,
      stops: stops !== undefined ? parseInt(stops, 10) : 0,
      stopCity: stopCity || '',
      price: basePrice,
      businessPrice: bPrice,
      economySeats: econSeatsCount,
      businessSeats: busSeatsCount,
      availableSeats: econSeatsCount + busSeatsCount,
      baggage: baggage || '23kg check-in + 7kg cabin',
      status: status || 'scheduled',
    });

    return res.status(201).json({
      success: true,
      message: 'Flight created successfully.',
      flight: newFlight,
    });
  } catch (error: any) {
    console.error('Create flight error:', error);
    return res.status(500).json({ success: false, message: 'Failed to create flight.' });
  }
});

// PUT /api/flights/:id - Admin update flight
router.put('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const updated = db.flights.findByIdAndUpdate(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Flight not found.' });
    }
    return res.json({ success: true, message: 'Flight updated successfully.', flight: updated });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: 'Failed to update flight.' });
  }
});

// DELETE /api/flights/:id - Admin delete flight
router.delete('/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const deleted = db.flights.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Flight not found.' });
    }
    return res.json({ success: true, message: 'Flight deleted successfully.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: 'Failed to delete flight.' });
  }
});

export { router as flightRoutes };
export default router;
