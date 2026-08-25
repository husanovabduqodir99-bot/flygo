import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, ShieldCheck, Award, HeartHandshake, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors duration-200">
      {/* Feature Value Props */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-100 dark:border-slate-800">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                Secure Bookings
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">256-bit encrypted checkout & protected payments</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center font-bold flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                Best Fare Guarantee
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">Direct airline rates with no hidden fees</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                500+ Routes
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">Extensive domestic & international connectivity</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center font-bold flex-shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                24/7 Dedicated Care
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">Round-the-clock passenger assistance desk</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase font-mono">
                Fly<span className="text-blue-600">Go</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Experience the next generation of seamless air travel. Live seat reservations, verified baggage allowances, and paperless electronic boarding passes in one intuitive platform.
            </p>
            <div className="text-xs text-slate-400 font-mono">
              Operating License: FL-UZ-2025/9088
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
              Discover
            </h5>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>
                <Link to="/flights" className="hover:text-blue-600 transition-colors">
                  Flight Search
                </Link>
              </li>
              <li>
                <Link to="/flights" className="hover:text-blue-600 transition-colors">
                  Popular Hubs
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-600 transition-colors">
                  Airline Partners
                </Link>
              </li>
              <li>
                <Link to="/flights" className="hover:text-blue-600 transition-colors">
                  Baggage Policies
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
              Company
            </h5>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>
                <Link to="/about" className="hover:text-blue-600 transition-colors">
                  About FlyGo
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 transition-colors">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 transition-colors">
                  Terms of Carriage
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
              Flight Deal Alerts
            </h5>
            <p className="text-xs text-slate-500">
              Subscribe to get exclusive seasonal discounts and international fare alerts straight to your inbox.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-4 py-2.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
              <button
                type="button"
                className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-xs font-black uppercase tracking-wider hover:bg-blue-700 shadow-md shadow-blue-600/20 cursor-pointer whitespace-nowrap"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} FlyGo Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Tashkent (TAS)</span>
            <span>•</span>
            <span>Istanbul (IST)</span>
            <span>•</span>
            <span>Dubai (DXB)</span>
            <span>•</span>
            <span>London (LHR)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
