import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plane,
  Eye,
  XCircle,
  CheckCircle2,
} from 'lucide-react';
import { api } from '../services/api.js';
import { DigitalTicket } from '../components/DigitalTicket.jsx';

export const MyBookings = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedBookingForModal, setSelectedBookingForModal] = useState(null);

  // Cancellation state
  const [cancellingId, setCancellingId] = useState(null);
  const [cancelSuccessMsg, setCancelSuccessMsg] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.get('/bookings/my');
      if (res.data.success) {
        setBookings(res.data.bookings);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load bookings.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking? A refund will be issued.')) {
      return;
    }
    setCancellingId(bookingId);
    setCancelSuccessMsg(null);
    try {
      const res = await api.patch(`/bookings/${bookingId}/cancel`);
      if (res.data.success) {
        setCancelSuccessMsg('Booking cancelled successfully and seats released.');
        fetchBookings();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking.');
    } finally {
      setCancellingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (activeFilter === 'all') return true;
    return b.status.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-10 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] uppercase font-black tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
              Reservation Center
            </span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              My Flight Bookings
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              View your itineraries, access digital boarding passes, or manage reservations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/flights')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-md shadow-blue-600/20 cursor-pointer self-start sm:self-auto active:scale-95 transition-all"
          >
            <Plane className="w-4 h-4 -rotate-45" />
            <span>Book New Flight</span>
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-full border border-slate-100 dark:border-slate-800 w-fit mb-6 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('confirmed')}
            className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeFilter === 'confirmed'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Confirmed ({bookings.filter((b) => b.status === 'confirmed').length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('cancelled')}
            className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeFilter === 'cancelled'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Cancelled ({bookings.filter((b) => b.status === 'cancelled').length})
          </button>
        </div>

        {cancelSuccessMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{cancelSuccessMsg}</span>
          </div>
        )}

        {/* Bookings List */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-44 bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 animate-pulse"></div>
            ))}
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="space-y-6">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left: Info */}
                  <div className="flex-1 space-y-4">
                    {/* Header: Ref & Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                          <Plane className="w-5 h-5 -rotate-45" />
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase tracking-wider">
                            REF: {booking.bookingNumber}
                          </span>
                          <span className="text-sm font-black text-slate-900 dark:text-white">
                            {booking.flight.airline} • <span className="font-mono">{booking.flight.flightNumber}</span>
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          booking.status === 'confirmed'
                            ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    {/* Route Info */}
                    <div className="grid grid-cols-3 items-center gap-2 sm:gap-4">
                      <div>
                        <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">
                          {booking.flight.from.code}
                        </span>
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{booking.flight.from.city}</p>
                        <span className="text-[11px] text-slate-400">{booking.flight.departureDate}</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <span className="text-[11px] text-slate-400 font-mono font-bold">{booking.flight.duration}</span>
                        <div className="w-full h-0.5 bg-slate-200 dark:bg-slate-700 relative my-1">
                          <Plane className="w-3.5 h-3.5 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90" />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {booking.flight.stops === 0 ? 'Direct Non-Stop' : `${booking.flight.stops} Stop`}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">
                          {booking.flight.to.code}
                        </span>
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{booking.flight.to.city}</p>
                        <span className="text-[11px] text-slate-400">{booking.flight.arrivalDate || booking.flight.departureDate}</span>
                      </div>
                    </div>

                    {/* Tags: Seats, Class, Passengers */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
                      <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">
                        Seats: <strong className="text-blue-600 dark:text-blue-400 font-mono">{booking.selectedSeats.join(', ')}</strong>
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold capitalize">
                        {booking.flightClass} Class
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold">
                        {booking.passengers.length} Passenger(s)
                      </span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="lg:w-56 lg:border-l lg:border-slate-100 lg:dark:border-slate-800 lg:pl-6 flex flex-col justify-between gap-4 pt-4 lg:pt-0 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Total Paid</span>
                      <span className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400">${booking.totalPrice}</span>
                      <span className="text-[10px] text-slate-400 block">via {booking.paymentDetails?.method || 'Card'}</span>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setSelectedBookingForModal(booking)}
                        className="w-full py-2.5 px-4 rounded-full font-bold uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 shadow-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Boarding Pass</span>
                      </button>

                      {booking.status === 'confirmed' && (
                        <button
                          type="button"
                          disabled={cancellingId === booking._id}
                          onClick={() => handleCancelBooking(booking._id)}
                          className="w-full py-2 px-4 rounded-full font-bold uppercase tracking-wider text-[10px] text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{cancellingId === booking._id ? 'Cancelling...' : 'Cancel Flight'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-[28px] p-12 text-center border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-[24px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mx-auto flex items-center justify-center">
              <Plane className="w-8 h-8 -rotate-45" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
              No bookings found
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Ready to explore? Choose from over 500+ global destinations and book your seat in seconds.
            </p>
            <button
              type="button"
              onClick={() => navigate('/flights')}
              className="px-6 py-3 rounded-full font-bold uppercase tracking-wider text-xs bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20 cursor-pointer"
            >
              Explore Flights
            </button>
          </div>
        )}

        {/* Modal for viewing Digital Ticket */}
        {selectedBookingForModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="relative w-full max-w-3xl my-8">
              <button
                type="button"
                onClick={() => setSelectedBookingForModal(null)}
                className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center z-10 shadow-lg border border-slate-700 cursor-pointer"
              >
                ✕
              </button>
              <DigitalTicket booking={selectedBookingForModal} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
