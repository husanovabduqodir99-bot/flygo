import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Plane,
  Download,
  Printer,
  CheckCircle2,
  Calendar,
  Clock,
  Luggage,
  ShieldCheck,
} from 'lucide-react';

export const DigitalTicket = ({ booking }) => {
  const flight = booking.flight;
  const primaryPassenger = booking.passengers[0] || {
    firstName: 'VALUED',
    lastName: 'PASSENGER',
    passportNumber: 'N/A',
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {/* Boarding Pass Card Styled with Perforated Edge */}
      <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden relative print:shadow-none print:border-slate-400">
        {/* Top Header Ribbon */}
        <div className="bg-blue-600 px-6 sm:px-8 py-5 text-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
              <Plane className="w-5 h-5 -rotate-45" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-200 block">
                Official Boarding Pass
              </span>
              <h2 className="text-xl font-black tracking-tight">{flight.airline}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4 text-right">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-blue-200 block font-bold">
                Electronic Ticket #
              </span>
              <span className="font-mono text-base font-black tracking-wider">
                {booking.bookingNumber}
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-black uppercase tracking-wider">
              {booking.flightClass} Class
            </span>
          </div>
        </div>

        {/* Flight Main Itinerary */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Route from -> to */}
            <div className="md:col-span-8 grid grid-cols-3 items-center gap-2">
              <div>
                <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-slate-900 dark:text-white block">
                  {flight.from.code}
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {flight.from.city}
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">
                  {flight.from.airportName}
                </span>
                <div className="mt-2 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                  {flight.departureTime}
                </div>
              </div>

              <div className="flex flex-col items-center justify-center space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  {flight.duration}
                </span>
                <div className="w-full h-0.5 bg-slate-200 dark:bg-slate-700 relative">
                  <Plane className="w-3.5 h-3.5 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {flight.stops === 0 ? 'Direct Non-Stop' : `${flight.stops} Stop`}
                </span>
              </div>

              <div className="text-right">
                <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-slate-900 dark:text-white block">
                  {flight.to.code}
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {flight.to.city}
                </span>
                <span className="text-[10px] text-slate-400 block font-mono">
                  {flight.to.airportName}
                </span>
                <div className="mt-2 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                  {flight.arrivalTime}
                </div>
              </div>
            </div>

            {/* QR Code Segment for Airport Scanner */}
            <div className="md:col-span-4 flex flex-col items-center justify-center md:border-l md:border-slate-100 md:dark:border-slate-800 md:pl-6 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
              <div className="p-3 bg-white rounded-2xl shadow-md border border-slate-100">
                <QRCodeSVG
                  value={`FLYGO-TICKET:${booking.bookingNumber}:${flight.flightNumber}:${booking.selectedSeats.join(',')}`}
                  size={96}
                  level="H"
                  includeMargin={false}
                />
              </div>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest mt-2">
                Gate Scanner Pass
              </span>
            </div>
          </div>

          {/* Passenger & Flight Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-bold">
                Passenger Name
              </span>
              <span className="font-bold text-slate-900 dark:text-white uppercase truncate block">
                {primaryPassenger.firstName} {primaryPassenger.lastName}
              </span>
            </div>

            <div>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-bold">
                Flight No & Aircraft
              </span>
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400 block">
                {flight.flightNumber} ({flight.aircraft || 'B787'})
              </span>
            </div>

            <div>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-bold">
                Assigned Seat(s)
              </span>
              <span className="font-mono font-black text-slate-900 dark:text-white text-sm block">
                {booking.selectedSeats.join(', ')}
              </span>
            </div>

            <div>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-bold">
                Gate / Boarding
              </span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 block">
                GATE B4 • 45m Prior
              </span>
            </div>
          </div>

          {/* Additional Passenger List if more than 1 */}
          {booking.passengers.length > 1 && (
            <div className="pt-2">
              <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-2">
                Additional Travelers on This Itinerary:
              </span>
              <div className="flex flex-wrap gap-2">
                {booking.passengers.slice(1).map((p, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {p.firstName} {p.lastName} ({p.passengerType || 'Adult'}) - Seat: {booking.selectedSeats[idx + 1] || 'Assigned'}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Ticket Footer Security Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Confirmed Airline Reservation</span>
            </div>
            <div className="flex items-center gap-2 font-mono">
              <Luggage className="w-4 h-4 text-blue-500" />
              <span>{flight.baggage}</span>
            </div>
            <div className="text-[10px] font-mono">
              Issued on: {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Download & Print Actions */}
      <div className="flex items-center justify-center gap-3 no-print pt-2">
        <button
          type="button"
          onClick={handlePrint}
          className="px-6 py-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold uppercase tracking-wider text-xs hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 shadow-sm transition-all cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print Boarding Pass</span>
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-md shadow-blue-600/20 flex items-center gap-2 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download PDF Ticket</span>
        </button>
      </div>
    </div>
  );
};
