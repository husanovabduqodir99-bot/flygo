import React, { useState, useEffect } from 'react';
import {
  Shield,
  Plane,
  Users,
  Ticket,
  DollarSign,
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { api } from '../services/api.js';

export const Admin = () => {
  const [stats, setStats] = useState(null);
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [airports, setAirports] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview, flights, bookings
  const [isLoading, setIsLoading] = useState(true);

  // Flight Add/Edit Modal
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false);
  const [editingFlightId, setEditingFlightId] = useState(null);
  const [flightForm, setFlightForm] = useState({
    airline: 'Uzbekistan Airways',
    flightNumber: 'HY-271',
    fromCode: 'TAS',
    toCode: 'IST',
    departureDate: '2025-06-20',
    departureTime: '09:00',
    arrivalDate: '2025-06-20',
    arrivalTime: '13:00',
    duration: '5h 00m',
    price: 350,
    businessPrice: 750,
    baggage: '23kg Checked + 8kg Cabin',
    aircraft: 'Boeing 787-8 Dreamliner',
    stops: 0,
    availableSeats: 60,
  });

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setIsLoading(true);
    try {
      const [statsRes, flightsRes, bookingsRes, airportsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/flights'),
        api.get('/admin/bookings'),
        api.get('/airports'),
      ]);

      if (statsRes.data.success) setStats(statsRes.data.stats);
      if (flightsRes.data.success) setFlights(flightsRes.data.flights);
      if (bookingsRes.data.success) setBookings(bookingsRes.data.bookings);
      if (airportsRes.data.success) setAirports(airportsRes.data.airports);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveFlight = async (e) => {
    e.preventDefault();
    try {
      const fromAirport = airports.find((a) => a.code === flightForm.fromCode) || {
        code: flightForm.fromCode,
        city: 'Tashkent',
        country: 'Uzbekistan',
        airportName: 'Islam Karimov Intl',
      };
      const toAirport = airports.find((a) => a.code === flightForm.toCode) || {
        code: flightForm.toCode,
        city: 'Istanbul',
        country: 'Turkey',
        airportName: 'Istanbul Airport',
      };

      const payload = {
        airline: flightForm.airline,
        flightNumber: flightForm.flightNumber,
        from: {
          code: fromAirport.code,
          city: fromAirport.city,
          country: fromAirport.country,
          airportName: fromAirport.name || fromAirport.airportName,
        },
        to: {
          code: toAirport.code,
          city: toAirport.city,
          country: toAirport.country,
          airportName: toAirport.name || toAirport.airportName,
        },
        departureDate: flightForm.departureDate,
        departureTime: flightForm.departureTime,
        arrivalDate: flightForm.arrivalDate,
        arrivalTime: flightForm.arrivalTime,
        duration: flightForm.duration,
        price: Number(flightForm.price),
        businessPrice: Number(flightForm.businessPrice),
        baggage: flightForm.baggage,
        aircraft: flightForm.aircraft,
        stops: Number(flightForm.stops),
        availableSeats: Number(flightForm.availableSeats),
      };

      if (editingFlightId) {
        await api.put(`/admin/flights/${editingFlightId}`, payload);
        setNotification({ type: 'success', text: 'Flight schedule updated successfully.' });
      } else {
        await api.post('/admin/flights', payload);
        setNotification({ type: 'success', text: 'New flight schedule published successfully.' });
      }

      setIsFlightModalOpen(false);
      setEditingFlightId(null);
      fetchAdminData();
    } catch (err) {
      setNotification({ type: 'error', text: err.response?.data?.message || 'Failed to save flight.' });
    }
  };

  const handleDeleteFlight = async (flightId) => {
    if (!window.confirm('Are you sure you want to cancel and delete this flight?')) return;
    try {
      await api.delete(`/admin/flights/${flightId}`);
      setNotification({ type: 'success', text: 'Flight removed from schedule.' });
      fetchAdminData();
    } catch (err) {
      setNotification({ type: 'error', text: 'Failed to delete flight.' });
    }
  };

  const handleOpenEdit = (flight) => {
    setEditingFlightId(flight._id);
    setFlightForm({
      airline: flight.airline,
      flightNumber: flight.flightNumber,
      fromCode: flight.from.code,
      toCode: flight.to.code,
      departureDate: flight.departureDate,
      departureTime: flight.departureTime,
      arrivalDate: flight.arrivalDate || flight.departureDate,
      arrivalTime: flight.arrivalTime,
      duration: flight.duration,
      price: flight.price,
      businessPrice: flight.businessPrice,
      baggage: flight.baggage,
      aircraft: flight.aircraft || 'Boeing 787',
      stops: flight.stops,
      availableSeats: flight.availableSeats,
    });
    setIsFlightModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-10 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-black shadow-lg shadow-amber-500/25">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400 block">
                Administrative Control Suite
              </span>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Operations & Flight Management
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingFlightId(null);
              setIsFlightModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-md shadow-blue-600/25 cursor-pointer active:scale-95 transition-all self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Publish Flight Route</span>
          </button>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div
            className={`p-4 rounded-2xl text-xs font-bold flex items-center justify-between gap-2 ${
              notification.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400'
            }`}
          >
            <div className="flex items-center gap-2">
              {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{notification.text}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-xs font-bold uppercase underline cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {/* Stats Metrics Grid */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Gross Revenue</span>
                <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">${stats.totalRevenue.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Confirmed Bookings</span>
                <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">{stats.totalBookings}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center font-bold">
                <Plane className="w-6 h-6 -rotate-45" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Active Flights</span>
                <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">{stats.totalFlights}</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">Registered Users</span>
                <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">{stats.totalUsers}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-full border border-slate-100 dark:border-slate-800 w-fit shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Flight Schedules ({flights.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bookings')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'bookings'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            All Bookings ({bookings.length})
          </button>
        </div>

        {/* Tab 1: Flights Schedule Table */}
        {activeTab === 'overview' && (
          <div className="bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Live Flight Departures & Routing
              </h3>
              <span className="text-xs text-slate-400 font-mono">{flights.length} Scheduled Flights</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="py-3 px-6">Flight / Airline</th>
                    <th className="py-3 px-6">Route</th>
                    <th className="py-3 px-6">Schedule</th>
                    <th className="py-3 px-6">Aircraft</th>
                    <th className="py-3 px-6">Fare (Eco / Biz)</th>
                    <th className="py-3 px-6">Seats Left</th>
                    <th className="py-3 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {flights.map((flight) => (
                    <tr key={flight._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-6 font-semibold">
                        <div className="text-slate-900 dark:text-white font-bold">{flight.airline}</div>
                        <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400">{flight.flightNumber}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-mono font-black text-slate-900 dark:text-white">
                          {flight.from.code} → {flight.to.code}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {flight.from.city} to {flight.to.city}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
                          {flight.departureTime} - {flight.arrivalTime}
                        </div>
                        <div className="text-[10px] text-slate-400">{flight.departureDate}</div>
                      </td>
                      <td className="py-4 px-6 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        {flight.aircraft || 'Boeing 787'}
                      </td>
                      <td className="py-4 px-6 font-mono">
                        <span className="font-bold text-slate-900 dark:text-white">${flight.price}</span> /{' '}
                        <span className="text-amber-600 dark:text-amber-400 font-bold">${flight.businessPrice}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 font-mono font-bold text-[10px] text-emerald-600 dark:text-emerald-400">
                          {flight.availableSeats} / 60
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(flight)}
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 cursor-pointer"
                          title="Edit Flight"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFlight(flight._id)}
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-600 hover:text-rose-700 cursor-pointer"
                          title="Delete Flight"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Bookings Registry Table */}
        {activeTab === 'bookings' && (
          <div className="bg-white dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Global Passenger Bookings & Tickets
              </h3>
              <span className="text-xs text-slate-400 font-mono">{bookings.length} Total Records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="py-3 px-6">Booking #</th>
                    <th className="py-3 px-6">Flight & Route</th>
                    <th className="py-3 px-6">Primary Passenger</th>
                    <th className="py-3 px-6">Seats Assigned</th>
                    <th className="py-3 px-6">Revenue</th>
                    <th className="py-3 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {bookings.map((b) => (
                    <tr key={b._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-6 font-mono font-bold text-blue-600 dark:text-blue-400">
                        {b.bookingNumber}
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900 dark:text-white">
                          {b.flight?.airline} ({b.flight?.flightNumber})
                        </div>
                        <div className="font-mono text-[10px] text-slate-400">
                          {b.flight?.from?.code} → {b.flight?.to?.code}
                        </div>
                      </td>
                      <td className="py-4 px-6 font-semibold">
                        <div className="text-slate-900 dark:text-white">
                          {b.passengers[0]?.firstName} {b.passengers[0]?.lastName}
                        </div>
                        <div className="text-[10px] text-slate-400">{b.passengers[0]?.email}</div>
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-slate-800 dark:text-slate-200">
                        {b.selectedSeats?.join(', ')}
                      </td>
                      <td className="py-4 px-6 font-mono font-black text-emerald-600 dark:text-emerald-400">
                        ${b.totalPrice}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            b.status === 'confirmed'
                              ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600'
                              : 'bg-rose-50 dark:bg-rose-950 text-rose-600'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create / Edit Flight Modal */}
        {isFlightModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-8 max-w-2xl w-full border border-slate-100 dark:border-slate-800 shadow-2xl space-y-6 my-8">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {editingFlightId ? 'Edit Flight Route' : 'Publish New Flight Schedule'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsFlightModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveFlight} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Airline Carrier
                    </label>
                    <input
                      type="text"
                      required
                      value={flightForm.airline}
                      onChange={(e) => setFlightForm({ ...flightForm, airline: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Flight Code / No
                    </label>
                    <input
                      type="text"
                      required
                      value={flightForm.flightNumber}
                      onChange={(e) => setFlightForm({ ...flightForm, flightNumber: e.target.value.toUpperCase() })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Origin Airport
                    </label>
                    <select
                      value={flightForm.fromCode}
                      onChange={(e) => setFlightForm({ ...flightForm, fromCode: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    >
                      {airports.map((a) => (
                        <option key={a.code} value={a.code}>
                          {a.city} ({a.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Destination Airport
                    </label>
                    <select
                      value={flightForm.toCode}
                      onChange={(e) => setFlightForm({ ...flightForm, toCode: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    >
                      {airports.map((a) => (
                        <option key={a.code} value={a.code}>
                          {a.city} ({a.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Departure Date
                    </label>
                    <input
                      type="date"
                      required
                      value={flightForm.departureDate}
                      onChange={(e) => setFlightForm({ ...flightForm, departureDate: e.target.value, arrivalDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Departure Time
                    </label>
                    <input
                      type="time"
                      required
                      value={flightForm.departureTime}
                      onChange={(e) => setFlightForm({ ...flightForm, departureTime: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Arrival Time
                    </label>
                    <input
                      type="time"
                      required
                      value={flightForm.arrivalTime}
                      onChange={(e) => setFlightForm({ ...flightForm, arrivalTime: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Economy Fare ($)
                    </label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={flightForm.price}
                      onChange={(e) => setFlightForm({ ...flightForm, price: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Business Fare ($)
                    </label>
                    <input
                      type="number"
                      required
                      min={20}
                      value={flightForm.businessPrice}
                      onChange={(e) => setFlightForm({ ...flightForm, businessPrice: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                      Flight Duration
                    </label>
                    <input
                      type="text"
                      required
                      value={flightForm.duration}
                      onChange={(e) => setFlightForm({ ...flightForm, duration: e.target.value })}
                      placeholder="5h 00m"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsFlightModalOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-blue-600/25 cursor-pointer"
                  >
                    {editingFlightId ? 'Save Flight Changes' : 'Publish Schedule'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
