import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  SlidersHorizontal,
  ArrowUpDown,
  Plane,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useBookingStore } from '../store/useStore.js';
import { api } from '../services/api.js';
import { FlightCard } from '../components/FlightCard.jsx';

export const Flights = () => {
  const navigate = useNavigate();
  const { searchParams, setSearchParams } = useBookingStore();

  const [flights, setFlights] = useState([]);
  const [airports, setAirports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [selectedAirline, setSelectedAirline] = useState('all');
  const [maxPrice, setMaxPrice] = useState(1500);
  const [stopsFilter, setStopsFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price-asc');

  // Search input overrides
  const [fromCode, setFromCode] = useState(searchParams.from || '');
  const [toCode, setToCode] = useState(searchParams.to || '');
  const [departureDate, setDepartureDate] = useState(searchParams.departureDate || '');

  useEffect(() => {
    fetchFlightsAndAirports();
  }, []);

  const fetchFlightsAndAirports = async () => {
    setIsLoading(true);
    try {
      const [flightsRes, airportsRes] = await Promise.all([
        api.get('/flights'),
        api.get('/airports'),
      ]);

      if (flightsRes.data.success) {
        setFlights(flightsRes.data.flights);
      }
      if (airportsRes.data.success) {
        setAirports(airportsRes.data.airports);
      }
    } catch (err) {
      console.error('Error loading flights:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Distinct list of airlines for filtering
  const airlineOptions = useMemo(() => {
    const set = new Set(flights.map((f) => f.airline));
    return Array.from(set);
  }, [flights]);

  // Filtered & Sorted Flights
  const filteredFlights = useMemo(() => {
    return flights
      .filter((flight) => {
        // Origin filter
        if (fromCode && flight.from.code.toLowerCase() !== fromCode.toLowerCase()) {
          return false;
        }
        // Destination filter
        if (toCode && flight.to.code.toLowerCase() !== toCode.toLowerCase()) {
          return false;
        }
        // Date filter
        if (departureDate && flight.departureDate !== departureDate) {
          return false;
        }
        // Airline filter
        if (selectedAirline !== 'all' && flight.airline !== selectedAirline) {
          return false;
        }
        // Price filter
        if (flight.price > maxPrice) {
          return false;
        }
        // Stops filter
        if (stopsFilter === 'direct' && flight.stops !== 0) return false;
        if (stopsFilter === '1stop' && flight.stops !== 1) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'duration') return a.duration.localeCompare(b.duration);
        if (sortBy === 'departure') return a.departureTime.localeCompare(b.departureTime);
        return 0;
      });
  }, [flights, fromCode, toCode, departureDate, selectedAirline, maxPrice, stopsFilter, sortBy]);

  const handleResetFilters = () => {
    setFromCode('');
    setToCode('');
    setDepartureDate('');
    setSelectedAirline('all');
    setMaxPrice(1500);
    setStopsFilter('all');
    setSortBy('price-asc');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Search Bar Pill */}
        <div className="bg-white dark:bg-slate-900 rounded-[28px] p-4 sm:p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-center">
            <div>
              <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                Origin
              </label>
              <select
                value={fromCode}
                onChange={(e) => setFromCode(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl text-xs font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
              >
                <option value="">All Origins (Global)</option>
                {airports.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                Destination
              </label>
              <select
                value={toCode}
                onChange={(e) => setToCode(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl text-xs font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
              >
                <option value="">All Destinations (Global)</option>
                {airports.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                Departure Date
              </label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 p-2 rounded-xl text-xs font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-mono focus:outline-none"
              />
            </div>

            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Left Filter Sidebar + Right Flight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filters Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6 sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
                    Filter Flights
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-400">
                  {filteredFlights.length} Results
                </span>
              </div>

              {/* Sort Order */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl text-xs font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
                >
                  <option value="price-asc">Price: Lowest First ($)</option>
                  <option value="price-desc">Price: Highest First ($)</option>
                  <option value="duration">Fastest Flight Time</option>
                  <option value="departure">Earliest Departure</option>
                </select>
              </div>

              {/* Max Price Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">
                    Max Ticket Price
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-mono">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={1500}
                  step={25}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              {/* Stops Filter */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                  Stops & Layover
                </label>
                <div className="space-y-1.5 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="stops"
                      checked={stopsFilter === 'all'}
                      onChange={() => setStopsFilter('all')}
                      className="text-blue-600"
                    />
                    <span>All Routes (Direct & Layovers)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="stops"
                      checked={stopsFilter === 'direct'}
                      onChange={() => setStopsFilter('direct')}
                      className="text-blue-600"
                    />
                    <span>Non-Stop Direct Flights Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="stops"
                      checked={stopsFilter === '1stop'}
                      onChange={() => setStopsFilter('1stop')}
                      className="text-blue-600"
                    />
                    <span>1 Stop Layover</span>
                  </label>
                </div>
              </div>

              {/* Airline Carrier Filter */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                  Airlines
                </label>
                <select
                  value={selectedAirline}
                  onChange={(e) => setSelectedAirline(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-2xl text-xs font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
                >
                  <option value="all">All Airlines</option>
                  {airlineOptions.map((airline) => (
                    <option key={airline} value={airline}>
                      {airline}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right Flight Cards List */}
          <div className="lg:col-span-8 space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-44 bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 animate-pulse"
                  ></div>
                ))}
              </div>
            ) : filteredFlights.length > 0 ? (
              filteredFlights.map((flight) => (
                <FlightCard key={flight._id} flight={flight} />
              ))
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 p-12 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 rounded-[24px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mx-auto flex items-center justify-center">
                  <Plane className="w-8 h-8 -rotate-45" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
                  No flights match your filters
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try adjusting the departure date, expanding the price budget, or resetting airport origin/destinations.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-6 py-3 rounded-full font-bold uppercase tracking-wider text-xs bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20 cursor-pointer"
                >
                  Reset Filter Parameters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
