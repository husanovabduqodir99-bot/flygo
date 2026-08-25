import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Booking Inquiry',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: 'Booking Inquiry', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-12 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 block">
            Customer Care & Flight Support
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            We're Here to Help You Fly
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Have questions about your flight reservation, baggage policy, or need special assistance? Our support agents are available 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                  Passenger Helpline
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">
                  +998 (71) 200-88-99
                </span>
                <span className="text-[11px] text-slate-400">Toll-Free & 24/7 International Desk</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                  Email Support Desk
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">
                  support@flygo-airlines.com
                </span>
                <span className="text-[11px] text-slate-400">Average response time: &lt; 15 mins</span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                  Central Operations Office
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">
                  Amir Timur Ave 107B, Tashkent
                </span>
                <span className="text-[11px] text-slate-400">Terminal 2 Ticketing Hall</span>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Send an Inquiry Message
            </h3>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you! Your message has been received by our flight operations desk.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Abduqodir Husanov"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Booking Inquiry">Booking & Reservation Inquiry</option>
                  <option value="Baggage Policy">Baggage & Allowance Clarification</option>
                  <option value="Seat Assignment">Seat Assignment & Meal Preference</option>
                  <option value="Flight Delay/Cancellation">Flight Schedule Assistance</option>
                  <option value="Corporate/Group">Corporate & Group Charter</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                  Message Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide your booking reference or details..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-full font-bold uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Flight Support Request</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
