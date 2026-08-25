import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { CheckCircle2, ArrowRight, Plane, Plus } from 'lucide-react';
import { useBookingStore } from '../store/useStore.js';
import { DigitalTicket } from '../components/DigitalTicket.jsx';

export const Ticket = () => {
  const navigate = useNavigate();
  const { completedBooking, resetBookingFlow } = useBookingStore();

  useEffect(() => {
    // Fire celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // Confetti fallback
    }
  }, []);

  if (!completedBooking) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-16 flex flex-col items-center justify-center text-center px-4 text-[#1E293B] dark:text-slate-100">
        <div className="w-16 h-16 rounded-[24px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
          <Plane className="w-8 h-8 -rotate-45" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-2">
          No Active Ticket Found
        </h2>
        <p className="text-xs text-slate-500 max-w-sm mb-6">
          You can search and book flights or review previous trips in your booking management portal.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/flights')}
            className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-md shadow-blue-600/20 cursor-pointer"
          >
            Search Flights
          </button>
          <button
            onClick={() => navigate('/my-bookings')}
            className="px-6 py-3 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold uppercase tracking-wider text-xs cursor-pointer"
          >
            My Bookings
          </button>
        </div>
      </div>
    );
  }

  const handleBookAnother = () => {
    resetBookingFlow();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-10 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Celebration Header */}
        <div className="no-print text-center max-w-xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[10px] font-black uppercase tracking-widest shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Booking Confirmed & E-Ticket Issued</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Ready for Takeoff
          </h1>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            A confirmation receipt and digital boarding pass have been attached to your passenger profile.
          </p>
        </div>

        {/* Digital Ticket Component with Live QR & Print Support */}
        <DigitalTicket booking={completedBooking} />

        {/* Next Actions */}
        <div className="no-print flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            type="button"
            onClick={() => navigate('/my-bookings')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold uppercase tracking-wider text-xs hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>View All Bookings</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </button>

          <button
            type="button"
            onClick={handleBookAnother}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Book Another Flight</span>
          </button>
        </div>
      </div>
    </div>
  );
};
