import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Plane,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Luggage,
  Sparkles,
} from 'lucide-react';
import { useBookingStore, useAuthStore } from '../store/useStore.js';

export const Passenger = () => {
  const navigate = useNavigate();
  const {
    selectedFlight,
    selectedSeats,
    passengers,
    setPassengers,
    flightClass,
  } = useBookingStore();
  const { user } = useAuthStore();

  const seatCount = selectedSeats.length > 0 ? selectedSeats.length : 1;

  // Initialize passenger state array based on seats count
  const [passengerList, setPassengerList] = useState(() => {
    if (passengers && passengers.length === seatCount) {
      return passengers;
    }
    return Array.from({ length: seatCount }, (_, i) => ({
      firstName: i === 0 && user ? user.name.split(' ')[0] : '',
      lastName: i === 0 && user ? user.name.split(' ').slice(1).join(' ') : '',
      email: i === 0 && user ? user.email : '',
      phone: i === 0 && user?.phone ? user.phone : '',
      passportNumber: i === 0 && user?.passportNumber ? user.passportNumber : '',
      nationality: i === 0 && user?.nationality ? user.nationality : 'Uzbekistan',
      passengerType: 'adult',
      extraLuggage: false,
    }));
  });

  useEffect(() => {
    if (!selectedFlight || selectedSeats.length === 0) {
      navigate('/flights');
    }
  }, [selectedFlight, selectedSeats]);

  if (!selectedFlight) return null;

  const handleInputChange = (index, field, value) => {
    const updated = [...passengerList];
    updated[index] = { ...updated[index], [field]: value };
    setPassengerList(updated);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setPassengers(passengerList);
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => navigate('/seat-selection')}
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Seat Map</span>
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
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
            <span>Passengers</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">—</span>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">4</span>
            <span>Payment</span>
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Passengers List Form Fields */}
            <div className="lg:col-span-8 space-y-6">
              {passengerList.map((p, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm space-y-5"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </div>
                      <h3 className="text-base font-black text-slate-900 dark:text-white">
                        Passenger {idx + 1} {idx === 0 ? '(Primary Traveler)' : ''}
                      </h3>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 font-mono font-bold text-xs text-blue-600 dark:text-blue-400">
                      Assigned Seat: {selectedSeats[idx] || 'Pending'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                        First / Given Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={p.firstName}
                        onChange={(e) => handleInputChange(idx, 'firstName', e.target.value)}
                        placeholder="e.g. Abduqodir"
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                        Last / Family Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={p.lastName}
                        onChange={(e) => handleInputChange(idx, 'lastName', e.target.value)}
                        placeholder="e.g. Husanov"
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                        Email (for E-Ticket delivery) *
                      </label>
                      <input
                        type="email"
                        required
                        value={p.email}
                        onChange={(e) => handleInputChange(idx, 'email', e.target.value)}
                        placeholder="passenger@example.com"
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                        Mobile Phone Number
                      </label>
                      <input
                        type="tel"
                        value={p.phone}
                        onChange={(e) => handleInputChange(idx, 'phone', e.target.value)}
                        placeholder="+998 90 123 45 67"
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                        Passport / Travel Document # *
                      </label>
                      <input
                        type="text"
                        required
                        value={p.passportNumber}
                        onChange={(e) => handleInputChange(idx, 'passportNumber', e.target.value.toUpperCase())}
                        placeholder="FA1234567"
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                        Nationality
                      </label>
                      <select
                        value={p.nationality}
                        onChange={(e) => handleInputChange(idx, 'nationality', e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        <option value="Uzbekistan">Uzbekistan</option>
                        <option value="Turkey">Turkey</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="Germany">Germany</option>
                        <option value="South Korea">South Korea</option>
                        <option value="Russia">Russia</option>
                      </select>
                    </div>
                  </div>

                  {/* Extra Baggage Add-On */}
                  <div className="pt-2">
                    <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={p.extraLuggage || false}
                        onChange={(e) => handleInputChange(idx, 'extraLuggage', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <div className="flex-1 text-xs">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                          <span>Add +23kg Checked Bag Protection</span>
                          <span className="text-blue-600 dark:text-blue-400 font-mono">+$35</span>
                        </div>
                        <span className="text-slate-400 block text-[11px]">
                          Standard {selectedFlight.baggage} already included free of charge.
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-4 sticky top-24 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">
                  Reservation Review
                </h3>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span>{selectedFlight.airline}</span>
                    <span className="font-mono text-blue-600">{selectedFlight.flightNumber}</span>
                  </div>
                  <div className="text-slate-500 font-medium">
                    {selectedFlight.from.city} ({selectedFlight.from.code}) → {selectedFlight.to.city} ({selectedFlight.to.code})
                  </div>
                  <div className="text-slate-400 font-mono text-[11px]">
                    {selectedFlight.departureDate} • {selectedFlight.departureTime}
                  </div>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    Seats: <strong className="text-blue-600 dark:text-blue-400 font-mono">{selectedSeats.join(', ')}</strong> ({flightClass})
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Real-Time E-Ticket Issuance</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Luggage className="w-4 h-4 text-blue-500" />
                    <span>Free Cabin & Hold Allowance</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
