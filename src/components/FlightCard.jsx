import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plane,
  Clock,
  Luggage,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useBookingStore } from '../store/useStore.js';

export const FlightCard = ({ flight, onSelect }) => {
  const navigate = useNavigate();
  const { setSelectedFlight, flightClass, setFlightClass } = useBookingStore();

  const handleBook = (selectedClass = 'economy') => {
    setFlightClass(selectedClass);
    setSelectedFlight(flight);
    if (onSelect) {
      onSelect(flight);
    } else {
      navigate('/seat-selection');
    }
  };

  const currentPrice = flightClass === 'business' ? flight.businessPrice : flight.price;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 group">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Side: Flight Airline & Route Details */}
        <div className="flex-1 space-y-5">
          {/* Airline Header & Aircraft Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shadow-inner">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                  {flight.airline}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                    {flight.flightNumber}
                  </span>
                  <span>•</span>
                  <span>{flight.aircraft || 'Boeing 787-8'}</span>
                </div>
              </div>
            </div>

            {/* Flight Perks Tag */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                <Luggage className="w-3.5 h-3.5 text-blue-600" />
                <span>{flight.baggage}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Itinerary</span>
              </span>
            </div>
          </div>

          {/* Route Times and Airports */}
          <div className="grid grid-cols-3 items-center gap-2 sm:gap-6 pt-2">
            {/* Origin Airport */}
            <div className="space-y-1">
              <span className="text-3xl font-black font-mono tracking-tight text-slate-900 dark:text-white block">
                {flight.from.code}
              </span>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                {flight.from.city}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {flight.departureTime}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block font-mono">
                {flight.departureDate}
              </span>
            </div>

            {/* Middle Flight Path Indicator */}
            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                {flight.duration}
              </span>

              <div className="relative w-full flex items-center justify-center">
                <div className="w-full h-0.5 bg-slate-200 dark:bg-slate-700"></div>
                <div className="absolute w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600">
                  <Plane className="w-3.5 h-3.5 rotate-90" />
                </div>
              </div>

              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {flight.stops === 0 ? 'Non-Stop Direct' : `${flight.stops} Stop`}
              </span>
            </div>

            {/* Destination Airport */}
            <div className="space-y-1 text-right">
              <span className="text-3xl font-black font-mono tracking-tight text-slate-900 dark:text-white block">
                {flight.to.code}
              </span>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                {flight.to.city}
              </p>
              <div className="flex items-center justify-end gap-1.5 text-xs text-slate-500 font-medium">
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {flight.arrivalTime}
                </span>
                <Clock className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <span className="text-[10px] text-slate-400 block font-mono">
                {flight.arrivalDate || flight.departureDate}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Pricing & Class Selection Action */}
        <div className="lg:w-72 lg:border-l lg:border-slate-100 lg:dark:border-slate-800 lg:pl-8 flex flex-col justify-between gap-5 pt-4 lg:pt-0 border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Fares From
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {flight.availableSeats} seats left
              </span>
            </div>

            {/* Class Tabs Selector */}
            <div className="grid grid-cols-2 gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => handleBook('economy')}
                className={`py-2 px-3 rounded-xl text-left transition-all cursor-pointer ${
                  flightClass === 'economy'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-wider block">Economy</span>
                <span className="text-sm font-black font-mono">${flight.price}</span>
              </button>

              <button
                type="button"
                onClick={() => handleBook('business')}
                className={`py-2 px-3 rounded-xl text-left transition-all cursor-pointer ${
                  flightClass === 'business'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-black uppercase tracking-wider block">Business</span>
                  <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                </div>
                <span className="text-sm font-black font-mono">${flight.businessPrice}</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleBook(flightClass)}
            className="w-full py-3.5 px-6 rounded-full font-bold uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 group-hover:bg-blue-600 transition-all cursor-pointer"
          >
            <span>Select & Pick Seats</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
