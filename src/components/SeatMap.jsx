import React from 'react';
import { Sparkles } from 'lucide-react';

export const SeatMap = ({
  seats,
  selectedSeats,
  onSeatToggle,
  flightClass,
  maxSelectable = 1,
}) => {
  // Generate 10 rows of 6 seats (A, B, C, D, E, F)
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const columnsLeft = ['A', 'B', 'C'];
  const columnsRight = ['D', 'E', 'F'];

  const getSeatData = (seatNumber) => {
    return seats?.find((s) => s.seatNumber === seatNumber);
  };

  const renderSeat = (seatNumber) => {
    const seatObj = getSeatData(seatNumber);
    const isBooked = seatObj?.isBooked;
    const isSelected = selectedSeats.includes(seatNumber);
    const isBusiness = seatObj?.seatClass === 'business' || parseInt(seatNumber) <= 2;
    const isPremium = seatObj?.isPremium;

    let baseClasses =
      'w-9 h-10 sm:w-11 sm:h-12 rounded-xl flex flex-col items-center justify-center font-mono text-xs font-bold transition-all relative cursor-pointer select-none';

    if (isBooked) {
      return (
        <div
          key={seatNumber}
          className={`${baseClasses} bg-slate-100 dark:bg-slate-800/50 text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-60`}
          title={`Seat ${seatNumber} (Occupied)`}
        >
          <span>{seatNumber}</span>
          <span className="text-[8px] uppercase tracking-tighter">Taken</span>
        </div>
      );
    }

    if (isSelected) {
      return (
        <button
          key={seatNumber}
          type="button"
          onClick={() => onSeatToggle(seatNumber)}
          className={`${baseClasses} bg-blue-600 text-white shadow-lg shadow-blue-600/40 ring-2 ring-blue-600 ring-offset-2 scale-105 z-10`}
          title={`Seat ${seatNumber} (Selected)`}
        >
          <span>{seatNumber}</span>
          <span className="text-[8px] uppercase font-black tracking-wider">✓ Picked</span>
        </button>
      );
    }

    if (isBusiness) {
      return (
        <button
          key={seatNumber}
          type="button"
          onClick={() => onSeatToggle(seatNumber)}
          className={`${baseClasses} bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 hover:scale-105`}
          title={`Seat ${seatNumber} (Business Class +$${seatObj?.price || 50})`}
        >
          <Sparkles className="w-2.5 h-2.5 text-amber-500 absolute top-1 right-1" />
          <span>{seatNumber}</span>
          <span className="text-[8px] font-black text-amber-600 uppercase">Biz</span>
        </button>
      );
    }

    if (isPremium) {
      return (
        <button
          key={seatNumber}
          type="button"
          onClick={() => onSeatToggle(seatNumber)}
          className={`${baseClasses} bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 hover:scale-105`}
          title={`Seat ${seatNumber} (Extra Legroom +$${seatObj?.price || 25})`}
        >
          <span>{seatNumber}</span>
          <span className="text-[8px] font-bold text-indigo-500 uppercase">+Legroom</span>
        </button>
      );
    }

    // Standard Economy Seat
    return (
      <button
        key={seatNumber}
        type="button"
        onClick={() => onSeatToggle(seatNumber)}
        className={`${baseClasses} bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 hover:scale-105 shadow-sm`}
        title={`Seat ${seatNumber} (Standard Economy)`}
      >
        <span>{seatNumber}</span>
        <span className="text-[8px] text-slate-400 uppercase font-sans">Std</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      {/* Plane Nose Cone Graphic */}
      <div className="w-40 h-16 rounded-t-full bg-slate-200 dark:bg-slate-800 border-t-2 border-x-2 border-slate-300 dark:border-slate-700 flex items-center justify-center mb-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          ✈️ Cockpit Front
        </span>
      </div>

      {/* Plane Cabin Body */}
      <div className="w-full bg-slate-50/80 dark:bg-slate-900/90 rounded-[32px] border-2 border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl relative overflow-hidden">
        {/* Cabin Window Illusions */}
        <div className="absolute left-2 top-12 bottom-12 flex flex-col justify-between">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-1.5 h-4 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          ))}
        </div>
        <div className="absolute right-2 top-12 bottom-12 flex flex-col justify-between">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-1.5 h-4 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          ))}
        </div>

        {/* Seat Column Header Labels */}
        <div className="flex items-center justify-between text-xs font-black font-mono text-slate-400 uppercase tracking-widest pb-4 mb-2 border-b border-slate-200 dark:border-slate-800 px-2 sm:px-4">
          <div className="flex gap-2 sm:gap-3 w-32 sm:w-40 justify-around">
            <span>A</span>
            <span>B</span>
            <span>C</span>
          </div>
          <span className="text-[10px] text-slate-400 font-sans uppercase">Aisle</span>
          <div className="flex gap-2 sm:gap-3 w-32 sm:w-40 justify-around">
            <span>D</span>
            <span>E</span>
            <span>F</span>
          </div>
        </div>

        {/* Seat Rows Grid */}
        <div className="space-y-3.5">
          {rows.map((rowNum) => {
            const isBusinessRow = rowNum <= 2;
            const isExitRow = rowNum === 6;

            return (
              <div key={rowNum} className="space-y-1">
                {isExitRow && (
                  <div className="text-center py-1 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 border border-dashed border-emerald-300 dark:border-emerald-800 my-2">
                    Emergency Exit Row • Extra Space
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  {/* Left 3 Seats */}
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    {columnsLeft.map((col) => renderSeat(`${rowNum}${col}`))}
                  </div>

                  {/* Aisle Row Number */}
                  <div className="w-6 text-center font-mono font-bold text-xs text-slate-400">
                    {rowNum}
                  </div>

                  {/* Right 3 Seats */}
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    {columnsRight.map((col) => renderSeat(`${rowNum}${col}`))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rear Galley & Restroom Tag */}
        <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-around text-[10px] font-black uppercase tracking-wider text-slate-400">
          <span>🚻 Lavatory</span>
          <span>☕ Galley Rear</span>
          <span>🚻 Lavatory</span>
        </div>
      </div>
    </div>
  );
};
