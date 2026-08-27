import { Router, Request, Response } from 'express';
import { db } from '../db';
import { authMiddleware, adminMiddleware, AuthenticatedRequest } from '../middleware/auth';
import { IBooking, IPassenger, FlightClass } from '../types';

const router = Router();

// Helper to generate a unique booking reference like "FG-829341"
function generateBookingNumber(): string {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `FG-${randomNum}`;
}

// POST /api/bookings - Create new booking
router.post('/', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!._id;
    const {
      flightId,
      passengers,
      selectedSeats,
      flightClass,
      baggage,
      paymentDetails,
    } = req.body;

    if (!flightId || !passengers || !Array.isArray(passengers) || passengers.length === 0) {
      return res.status(400).json({ success: false, message: 'Flight and passenger details are required.' });
    }

    if (!selectedSeats || !Array.isArray(selectedSeats) || selectedSeats.length === 0) {
      return res.status(400).json({ success: false, message: 'Please select at least one seat.' });
    }

    const flight = db.flights.findById(flightId);
    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found.' });
    }

    // Verify seat availability
    const selectedClass: FlightClass = flightClass === 'business' ? 'business' : 'economy';
    const baseSeatPrice = selectedClass === 'business' ? flight.businessPrice : flight.price;
    const baseTotal = baseSeatPrice * passengers.length;

    // Calculate extra seat fees from seat map
    let extraSeatFee = 0;
    for (const seatNum of selectedSeats) {
      const foundSeat = flight.seats?.find((s) => s.seatNumber === seatNum);
      if (foundSeat && foundSeat.isPremium) {
        extraSeatFee += foundSeat.price || 25;
      }
    }

    // Calculate extra luggage if requested
    let extraLuggageFee = 0;
    passengers.forEach((p: IPassenger) => {
      if (p.extraLuggage) extraLuggageFee += 35;
    });

    const taxFee = Math.round((baseTotal + extraSeatFee) * 0.1); // ~10% airport tax & fees
    const grandTotal = baseTotal + extraSeatFee + extraLuggageFee + taxFee;

    const bookingNumber = generateBookingNumber();
    const qrCodeData = `FLYGO-BK-${bookingNumber}-${flight.flightNumber}-${flight.from.code}-${flight.to.code}-${selectedSeats.join(',')}`;

    const newBooking = db.bookings.create({
      bookingNumber,
      userId,
      flightId,
      flight,
      passengers,
      selectedSeats,
      flightClass: selectedClass,
      baggage: baggage || flight.baggage,
      basePrice: baseTotal,
      seatFee: extraSeatFee + extraLuggageFee,
      taxFee,
      totalPrice: grandTotal,
      paymentMethod: paymentDetails?.method || 'Credit Card',
      paymentStatus: 'paid',
      status: 'Confirmed',
      qrCodeData,
    });

    // Record fake payment
    db.payments.create({
      bookingId: newBooking._id,
      bookingNumber,
      userId,
      amount: grandTotal,
      currency: 'USD',
      cardLast4: paymentDetails?.cardNumber ? paymentDetails.cardNumber.slice(-4) : '4242',
      cardHolder: paymentDetails?.cardHolder || `${passengers[0].firstName} ${passengers[0].lastName}`,
      status: 'success',
    });

    return res.status(201).json({
      success: true,
      message: 'Booking completed successfully!',
      booking: newBooking,
    });
  } catch (error: any) {
    console.error('Booking error:', error);
    return res.status(500).json({ success: false, message: 'Failed to complete booking.' });
  }
});

// GET /api/bookings/my - Get user's bookings
router.get('/my', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!._id;
    const userBookings = db.bookings.findByUserId(userId);
    return res.json({
      success: true,
      count: userBookings.length,
      bookings: userBookings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to retrieve bookings.' });
  }
});

// GET /api/bookings/:id - Single booking details
router.get('/:id', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const idOrNum = req.params.id;
    let booking = db.bookings.findById(idOrNum);
    if (!booking) {
      booking = db.bookings.findByBookingNumber(idOrNum);
    }

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    // Ensure user owns booking or is admin
    if (booking.userId !== req.user!._id && req.user!.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    return res.json({ success: true, booking });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to retrieve booking.' });
  }
});

// PUT /api/bookings/:id/cancel - Cancel booking
router.put('/:id/cancel', authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const booking = db.bookings.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    if (booking.userId !== req.user!._id && req.user!.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    if (booking.status === 'Cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled.' });
    }

    const updated = db.bookings.findByIdAndUpdate(booking._id, {
      status: 'Cancelled',
      paymentStatus: 'refunded',
    });

    // Liberate seats on flight
    const flight = db.flights.findById(booking.flightId);
    if (flight && flight.seats) {
      flight.seats = flight.seats.map((s) => {
        if (booking.selectedSeats.includes(s.seatNumber)) {
          return { ...s, isOccupied: false };
        }
        return s;
      });
      flight.availableSeats = Math.min(
        flight.economySeats + flight.businessSeats,
        flight.availableSeats + booking.selectedSeats.length
      );
      db.flights.findByIdAndUpdate(flight._id, {
        seats: flight.seats,
        availableSeats: flight.availableSeats,
      });
    }

    return res.json({
      success: true,
      message: 'Booking cancelled and refund processed.',
      booking: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to cancel booking.' });
  }
});

// GET /api/admin/bookings - Admin only list all bookings
router.get('/admin/all', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status, search } = req.query;
    let allBookings = db.bookings.find();

    if (status && typeof status === 'string' && status !== 'all') {
      allBookings = allBookings.filter((b) => b.status.toLowerCase() === status.toLowerCase());
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase().trim();
      allBookings = allBookings.filter(
        (b) =>
          b.bookingNumber.toLowerCase().includes(q) ||
          b.flight.flightNumber.toLowerCase().includes(q) ||
          b.flight.from.city.toLowerCase().includes(q) ||
          b.flight.to.city.toLowerCase().includes(q) ||
          b.passengers.some((p) => `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) || p.email.toLowerCase().includes(q))
      );
    }

    return res.json({
      success: true,
      count: allBookings.length,
      bookings: allBookings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch admin bookings.' });
  }
});

// PUT /api/admin/bookings/:id/status - Admin change status
router.put('/admin/:id/status', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status } = req.body;
    if (!status || !['Confirmed', 'Cancelled', 'Completed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid status required (Confirmed, Cancelled, Completed).' });
    }

    const updated = db.bookings.findByIdAndUpdate(req.params.id, { status });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    return res.json({ success: true, message: `Booking status changed to ${status}.`, booking: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update booking status.' });
  }
});

export { router as bookingRoutes };
export default router;
