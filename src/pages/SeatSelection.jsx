import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  ShieldCheck,
  Sparkles,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { useBookingStore } from '../store/useStore.js';
import { SeatMap } from '../components/SeatMap.jsx';

export const SeatSelection = () => {
  const navigate = useNavigate();
  const {
    selectedFlight,
    selectedSeats,
    setSelectedSeats,
    flightClass,
    passengers,
  } = useBookingStore();

  const [currentSelected, setCurrentSelected] = useState(selectedSeats || []);
  const passengerCount = passengers.length > 0 ? passengers.length : 1;

  useEffect(() => {
    if (!selectedFlight) {
      navigate('/flights');
    }
  }, [selectedFlight]);

  if (!selectedFlight) return null;

  const handleSeatToggle = (seatNumber) => {
    if (currentSelected.includes(seatNumber)) {
      setCurrentSelected(currentSelected.filter((s) => s !== seatNumber));
    } else {
      if (currentSelected.length < passengerCount) {
        setCurrentSelected([...currentSelected, seatNumber]);
      } else {
        // Replace last chosen seat
        setCurrentSelected([...currentSelected.slice(1), seatNumber]);
      }
    }
  };

  const handleContinue = () => {
    setSelectedSeats(currentSelected);
    navigate('/passenger');
  };

  // Seat Price calculation
  let seatFees = 0;
  currentSelected.forEach((seatNum) => {
    const seatObj = selectedFlight.seats?.find((s) => s.seatNumber === seatNum);
    if (seatObj && seatObj.isPremium) seatFees += seatObj.price || 25;
    if (seatObj && seatObj.seatClass === 'business') seatFees += seatObj.price || 50;
  });

  const basePrice =
    flightClass === 'business' ? selectedFlight.businessPrice : selectedFlight.price;
  const totalPrice = basePrice * passengerCount + seatFees;

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => navigate('/flights')}
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Flights</span>
        </button>

        {/* Steps Progress */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8 text-[10px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">1</span>
            <span>Flight</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">—</span>
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">2</span>
            <span>Seat</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">—</span>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">3</span>
            <span>Passengers</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">—</span>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">4</span>
            <span>Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Seat Map Area */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Aircraft Cabin Layout
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select {passengerCount} seat{passengerCount > 1 ? 's' : ''} for your itinerary on {selectedFlight.airline}.
                </p>
              </div>

              {/* Legend Badges */}
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-3.5 rounded bg-white dark:bg-slate-800 border border-slate-300"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-3.5 rounded bg-blue-600"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-3.5 rounded bg-amber-100 dark:bg-amber-900 border border-amber-400"></div>
                  <span>Business</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3.5 h-3.5 rounded bg-slate-200 dark:bg-slate-700 opacity-60"></div>
                  <span>Occupied</span>
                </div>
              </div>
            </div>

            {/* Interactive Seat Map View */}
            <SeatMap
              seats={selectedFlight.seats}
              selectedSeats={currentSelected}
              onSeatToggle={handleSeatToggle}
              flightClass={flightClass}
              maxSelectable={passengerCount}
            />
          </div>

          {/* Right Summary & Checkout Sticky Box */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">
                Booking Summary
              </h3>

              {/* Flight Details Snippet */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-blue-600 dark:text-blue-400 font-mono">
                    {selectedFlight.flightNumber}
                  </span>
                  <span className="text-slate-500">{selectedFlight.airline}</span>
                </div>

                <div className="flex items-center justify-between text-base font-black font-mono">
                  <span>{selectedFlight.from.code}</span>
                  <Plane className="w-3.5 h-3.5 text-slate-400 rotate-90" />
                  <span>{selectedFlight.to.code}</span>
                </div>

                <div className="text-[11px] text-slate-400 flex justify-between font-mono">
                  <span>{selectedFlight.departureDate}</span>
                  <span>{selectedFlight.departureTime}</span>
                </div>
              </div>

              {/* Selected Seats Display */}
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                  Chosen Seat(s)
                </span>
                {currentSelected.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {currentSelected.map((seat) => (
                      <span
                        key={seat}
                        className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 font-mono font-black text-xs text-blue-700 dark:text-blue-300"
                      >
                        Seat {seat}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                    Please pick {passengerCount} seat{passengerCount > 1 ? 's' : ''} on the map to proceed.
                  </p>
                )}
              </div>

              {/* Pricing Breakdown */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Base Flight Fare ({passengerCount}x)</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    ${basePrice * passengerCount}
                  </span>
                </div>

                {seatFees > 0 && (
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Seat Premium Fees</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      +${seatFees}
                    </span>
                  </div>
                )}

                <div className="pt-2 flex justify-between items-baseline">
                  <span className="font-black text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                    Subtotal
                  </span>
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
                    ${totalPrice}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                disabled={currentSelected.length === 0}
                onClick={handleContinue}
                className="w-full py-4 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Continue to Passenger Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
