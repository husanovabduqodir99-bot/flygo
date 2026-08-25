import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plane,
  Calendar,
  Users,
  Search,
  ArrowRightLeft,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { useBookingStore } from '../store/useStore.js';
import { api } from '../services/api.js';
import { FlightCard } from '../components/FlightCard.jsx';

export const Home = () => {
  const navigate = useNavigate();
  const { searchParams, setSearchParams } = useBookingStore();

  const [airports, setAirports] = useState([]);
  const [featuredFlights, setFeaturedFlights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Form states
  const [tripType, setTripType] = useState('one-way');
  const [fromCode, setFromCode] = useState('TAS');
  const [toCode, setToCode] = useState('IST');
  const [departureDate, setDepartureDate] = useState('2025-06-15');
  const [returnDate, setReturnDate] = useState('2025-06-25');
  const [passengersCount, setPassengersCount] = useState(1);
  const [flightClass, setFlightClass] = useState('economy');

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setIsLoading(true);
    try {
      const [airportsRes, flightsRes] = await Promise.all([
        api.get('/airports'),
        api.get('/flights'),
      ]);

      if (airportsRes.data.success) {
        setAirports(airportsRes.data.airports);
      }
      if (flightsRes.data.success) {
        setFeaturedFlights(flightsRes.data.flights.slice(0, 4));
      }
    } catch (err) {
      console.error('Failed to load initial data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwapAirports = () => {
    const temp = fromCode;
    setFromCode(toCode);
    setToCode(temp);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams({
      tripType,
      from: fromCode,
      to: toCode,
      departureDate,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      passengers: passengersCount,
      flightClass,
    });
    navigate('/flights');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-[#1E293B] dark:text-slate-100 transition-colors duration-200">
      {/* Hero Section with Clean Modern Sky Gradient & High-Contrast Typography */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-blue-50/70 via-slate-50 to-[#F8FAFC] dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 dark:bg-blue-500/10 border border-blue-600/20 text-blue-700 dark:text-blue-300 text-xs font-black uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Next-Gen Airline Reservations</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Elevate Your Journey Across the Skies
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal max-w-2xl mx-auto">
              Direct booking with premier international airlines. Experience seamless digital seat selection, guaranteed transparent rates, and instant boarding passes.
            </p>
          </div>

          {/* Interactive Flight Search Box Widget */}
          <div className="mt-10 sm:mt-12 max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-800">
            {/* Trip Type & Class Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-full text-xs font-black uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setTripType('one-way')}
                  className={`px-5 py-2 rounded-full transition-all cursor-pointer ${
                    tripType === 'one-way'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  One Way
                </button>
                <button
                  type="button"
                  onClick={() => setTripType('round-trip')}
                  className={`px-5 py-2 rounded-full transition-all cursor-pointer ${
                    tripType === 'round-trip'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  Round Trip
                </button>
              </div>

              {/* Cabin Class & Passenger Dropdowns */}
              <div className="flex items-center gap-3">
                <select
                  value={flightClass}
                  onChange={(e) => setFlightClass(e.target.value)}
                  className="px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                >
                  <option value="economy">Economy Class</option>
                  <option value="business">Business Class</option>
                </select>

                <select
                  value={passengersCount}
                  onChange={(e) => setPassengersCount(Number(e.target.value))}
                  className="px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
                >
                  <option value={1}>1 Passenger</option>
                  <option value={2}>2 Passengers</option>
                  <option value={3}>3 Passengers</option>
                  <option value={4}>4 Passengers</option>
                </select>
              </div>
            </div>

            {/* Flight Search Form Grid */}
            <form onSubmit={handleSearchSubmit} className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Origin Selector */}
                <div className="md:col-span-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-500 transition-colors">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                    From Origin
                  </label>
                  <select
                    value={fromCode}
                    onChange={(e) => setFromCode(e.target.value)}
                    className="w-full bg-transparent font-black text-slate-900 dark:text-white text-base focus:outline-none cursor-pointer"
                  >
                    {airports.map((airport) => (
                      <option key={airport.code} value={airport.code} className="dark:bg-slate-900">
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-slate-400 block mt-0.5 truncate">
                    {airports.find((a) => a.code === fromCode)?.name || 'International Airport'}
                  </span>
                </div>

                {/* Swap Airports Button */}
                <div className="md:col-span-1 flex justify-center">
                  <button
                    type="button"
                    onClick={handleSwapAirports}
                    className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:scale-110 shadow-sm flex items-center justify-center transition-all cursor-pointer"
                    title="Swap route"
                  >
                    <ArrowRightLeft className="w-4 h-4" />
                  </button>
                </div>

                {/* Destination Selector */}
                <div className="md:col-span-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-500 transition-colors">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                    To Destination
                  </label>
                  <select
                    value={toCode}
                    onChange={(e) => setToCode(e.target.value)}
                    className="w-full bg-transparent font-black text-slate-900 dark:text-white text-base focus:outline-none cursor-pointer"
                  >
                    {airports.map((airport) => (
                      <option key={airport.code} value={airport.code} className="dark:bg-slate-900">
                        {airport.city} ({airport.code})
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-slate-400 block mt-0.5 truncate">
                    {airports.find((a) => a.code === toCode)?.name || 'Destination Hub'}
                  </span>
                </div>

                {/* Departure Date */}
                <div className="md:col-span-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-500 transition-colors">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                    Departure Date
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full bg-transparent font-black text-slate-900 dark:text-white text-sm focus:outline-none font-mono cursor-pointer"
                  />
                  <span className="text-[11px] text-slate-400 block mt-0.5">Direct & Flex Dates</span>
                </div>

                {/* Submit Action Button */}
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl font-black uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Popular Global Hubs Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
                Trending Destinations
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Top Flight Routes & International Hubs
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('/flights')}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider cursor-pointer"
            >
              <span>Explore 500+ Routes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                city: 'Istanbul',
                code: 'IST',
                country: 'Turkey',
                airline: 'Turkish Airlines',
                fare: '$320',
                img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80',
              },
              {
                city: 'Dubai',
                code: 'DXB',
                country: 'United Arab Emirates',
                airline: 'Emirates / FlyDubai',
                fare: '$380',
                img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
              },
              {
                city: 'London',
                code: 'LHR',
                country: 'United Kingdom',
                airline: 'Uzbekistan Airways',
                fare: '$540',
                img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80',
              },
              {
                city: 'Seoul',
                code: 'ICN',
                country: 'South Korea',
                airline: 'Korean Air / Asiana',
                fare: '$610',
                img: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=600&q=80',
              },
            ].map((hub) => (
              <div
                key={hub.code}
                onClick={() => {
                  setFromCode('TAS');
                  setToCode(hub.code);
                  navigate('/flights');
                }}
                className="group relative rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={hub.img}
                    alt={hub.city}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 text-white flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-blue-300 uppercase block">
                      {hub.code} • {hub.country}
                    </span>
                    <h3 className="text-xl font-black">{hub.city}</h3>
                    <span className="text-[11px] text-slate-300 block">{hub.airline}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] uppercase font-bold text-slate-300 block">From</span>
                    <span className="text-xl font-black font-mono text-emerald-400">{hub.fare}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Flights List Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] uppercase font-black tracking-widest text-blue-600 dark:text-blue-400 block mb-1">
              Live Schedules
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Featured Available Departures
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/flights')}
            className="px-6 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold uppercase tracking-wider text-xs hover:bg-slate-800 transition-all cursor-pointer self-start sm:self-auto"
          >
            View All Schedules
          </button>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 animate-pulse"
              ></div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {featuredFlights.map((flight) => (
              <FlightCard key={flight._id} flight={flight} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
