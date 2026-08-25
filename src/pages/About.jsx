import React from 'react';
import { Plane, ShieldCheck, Award, Users, Globe, Sparkles, HeartHandshake } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-12 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-[10px] font-black uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pioneering Airline Technology</span>
          </div>

          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            About FlyGo Airlines & Travel
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-400">
            Founded with a vision to redefine commercial air mobility, FlyGo connects travelers with leading global carriers through verified schedules, transparent pricing, and instant paperless boarding passes.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold">
              <Plane className="w-6 h-6 -rotate-45" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Global Route Network
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Operating non-stop and code-share routes spanning Central Asia, the Middle East, Europe, and the Americas with cutting-edge fleets.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Guaranteed Ticket Security
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Instant electronic QR ticketing validated directly with airport gate systems, ensuring effortless departures and check-in.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Best Rate Commitment
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Zero hidden surcharges. Transparent breakdowns for economy and business classes with generous baggage allowances included.
            </p>
          </div>
        </div>

        {/* Milestone Stats */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[32px] p-8 sm:p-12 text-white shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <span className="text-3xl sm:text-4xl font-black font-mono block">500+</span>
              <span className="text-[11px] uppercase tracking-widest text-blue-200 mt-1 block font-bold">
                Airport Hubs
              </span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-black font-mono block">2.4M</span>
              <span className="text-[11px] uppercase tracking-widest text-blue-200 mt-1 block font-bold">
                Passengers Flown
              </span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-black font-mono block">99.8%</span>
              <span className="text-[11px] uppercase tracking-widest text-blue-200 mt-1 block font-bold">
                On-Time Departures
              </span>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-black font-mono block">24/7</span>
              <span className="text-[11px] uppercase tracking-widest text-blue-200 mt-1 block font-bold">
                Live Flight Desk
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
