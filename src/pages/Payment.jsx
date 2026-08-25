import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  ShieldCheck,
  Lock,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  Calendar,
  KeyRound,
  User,
} from 'lucide-react';
import { useBookingStore, useAuthStore } from '../store/useStore.js';
import { api } from '../services/api.js';

export const Payment = () => {
  const navigate = useNavigate();
  const {
    selectedFlight,
    selectedSeats,
    passengers,
    flightClass,
    setCompletedBooking,
  } = useBookingStore();
  const { isAuthenticated } = useAuthStore();

  // Payment Form States
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardHolder, setCardHolder] = useState(
    passengers[0] ? `${passengers[0].firstName} ${passengers[0].lastName}` : 'ABDUQODIR HUSANOV'
  );
  const [expiryDate, setExpiryDate] = useState('12/28');
  const [cvv, setCvv] = useState('888');

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (!selectedFlight || selectedSeats.length === 0 || passengers.length === 0) {
      navigate('/flights');
    }
  }, [selectedFlight, selectedSeats, passengers]);

  if (!selectedFlight) return null;

  // Calculation
  const count = passengers.length;
  const basePrice = flightClass === 'business' ? selectedFlight.businessPrice : selectedFlight.price;
  const baseTotal = basePrice * count;

  let seatFees = 0;
  selectedSeats.forEach((seatNum) => {
    const seatObj = selectedFlight.seats?.find((s) => s.seatNumber === seatNum);
    if (seatObj && seatObj.isPremium) seatFees += seatObj.price || 25;
  });

  const luggageFees = passengers.filter((p) => p.extraLuggage).length * 35;
  const taxFee = Math.round((baseTotal + seatFees + luggageFees) * 0.1);
  const grandTotal = baseTotal + seatFees + luggageFees + taxFee;

  const handleFillDemoCard = () => {
    setCardNumber('4532 8920 1839 4242');
    setCardHolder(passengers[0] ? `${passengers[0].firstName} ${passengers[0].lastName}` : 'JOHN DOE');
    setExpiryDate('08/29');
    setCvv('739');
    setErrorMessage(null);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    // If user is not authenticated, prompt to login
    if (!isAuthenticated) {
      setErrorMessage('Please log in or create an account to complete your airline booking.');
      return;
    }

    if (!cardNumber || !cardHolder || !expiryDate || !cvv) {
      setErrorMessage('Please complete all payment fields.');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate real bank payment network delay
      await new Promise((r) => setTimeout(r, 1500));

      const payload = {
        flightId: selectedFlight._id,
        passengers,
        selectedSeats,
        flightClass,
        baggage: selectedFlight.baggage,
        paymentDetails: {
          method: paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'apple' ? 'Apple Pay' : 'PayPal',
          cardNumber: cardNumber.replace(/\s+/g, ''),
          cardHolder,
        },
      };

      const res = await api.post('/bookings', payload);

      if (res.data.success) {
        setCompletedBooking(res.data.booking);
        navigate('/ticket');
      } else {
        setErrorMessage(res.data.message || 'Payment failed.');
      }
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Transaction failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 text-[#1E293B] dark:text-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => navigate('/passenger')}
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Passenger Details</span>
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
          <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">4</span>
            <span>Payment</span>
          </div>
        </div>

        {/* Demo Notice Banner */}
        <div className="bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/80 rounded-[20px] p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 dark:text-blue-200">
                Demo Payment Sandbox Mode
              </h4>
              <p className="text-[11px] text-blue-700/80 dark:text-blue-300">
                This is a simulated transaction. No real funds are charged. Click Autofill to populate test card details.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleFillDemoCard}
            className="px-4 py-2 rounded-full bg-white dark:bg-blue-900 text-blue-700 dark:text-blue-200 text-xs font-black uppercase tracking-wider border border-blue-300 dark:border-blue-700 hover:bg-blue-50 shadow-sm cursor-pointer whitespace-nowrap active:scale-95"
          >
            Autofill Test Card
          </button>
        </div>

        <form onSubmit={handlePayment}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Payment Section */}
            <div className="lg:col-span-7 space-y-6">
              {/* Payment Methods */}
              <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Payment Method
                </h3>

                {/* Method selector buttons */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-2xl border text-center font-black uppercase tracking-wider text-[10px] transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                    <span>Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple')}
                    className={`p-3 rounded-2xl border text-center font-black uppercase tracking-wider text-[10px] transition-all cursor-pointer ${
                      paymentMethod === 'apple'
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="text-base block mb-1"></span>
                    <span>Apple Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-3 rounded-2xl border text-center font-black uppercase tracking-wider text-[10px] transition-all cursor-pointer ${
                      paymentMethod === 'paypal'
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="text-base font-bold text-blue-600 block mb-1">P</span>
                    <span>PayPal Demo</span>
                  </button>
                </div>

                {/* Interactive Hologram Card Graphic */}
                <div className="relative w-full h-48 sm:h-52 rounded-[24px] bg-gradient-to-tr from-slate-950 via-slate-900 to-blue-900 p-6 text-white shadow-xl flex flex-col justify-between overflow-hidden border border-white/10">
                  <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-blue-500/20 blur-2xl"></div>

                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-black tracking-widest uppercase">FlyGo Card</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-blue-200">DEBIT / CREDIT</span>
                  </div>

                  <div className="font-mono text-lg sm:text-xl font-black tracking-widest relative z-10 text-slate-100">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>

                  <div className="flex items-center justify-between text-xs relative z-10">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-black">Cardholder</span>
                      <span className="font-bold uppercase tracking-wider truncate max-w-[180px] block">
                        {cardHolder || 'TRAVELER NAME'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-black">Expires</span>
                      <span className="font-mono font-bold">{expiryDate || 'MM/YY'}</span>
                    </div>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4 pt-2">
                  <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-400">
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-0.5">
                      Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        className="w-full bg-transparent font-mono font-bold text-sm text-slate-900 dark:text-white border-none focus:outline-none pl-8"
                        required
                      />
                      <CreditCard className="w-4 h-4 text-slate-400 absolute left-0 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-400">
                    <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-0.5">
                      Cardholder Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                        placeholder="NAME ON CARD"
                        className="w-full bg-transparent font-bold text-sm text-slate-900 dark:text-white border-none focus:outline-none pl-8 uppercase"
                        required
                      />
                      <User className="w-4 h-4 text-slate-400 absolute left-0 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-400">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-0.5">
                        Expiry Date
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full bg-transparent font-mono font-bold text-sm text-slate-900 dark:text-white border-none focus:outline-none pl-8"
                          required
                        />
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-0 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-700/80 focus-within:border-blue-400">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block mb-0.5">
                        Security Code (CVV)
                      </label>
                      <div className="relative">
                        <input
                          type="password"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          placeholder="888"
                          maxLength={4}
                          className="w-full bg-transparent font-mono font-bold text-sm text-slate-900 dark:text-white border-none focus:outline-none pl-8"
                          required
                        />
                        <KeyRound className="w-4 h-4 text-slate-400 absolute left-0 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>
                </div>

                {errorMessage && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Summary & Confirm */}
            <div className="lg:col-span-5 sticky top-24 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">
                  Payment Summary
                </h3>

                <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>Flight ({selectedFlight.airline})</span>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">${baseTotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Selected Seats ({selectedSeats.join(', ')})</span>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">+${seatFees}</span>
                  </div>

                  {luggageFees > 0 && (
                    <div className="flex justify-between text-blue-600 dark:text-blue-400">
                      <span>Additional Baggage</span>
                      <span className="font-bold font-mono">+${luggageFees}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-400">
                    <span>Taxes & Security Fees</span>
                    <span className="font-bold text-slate-900 dark:text-white font-mono">+${taxFee}</span>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-baseline">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Total Charge</span>
                    <span className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono">
                      ${grandTotal}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Authorizing E-Ticket...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Pay Now & Issue Ticket</span>
                    </>
                  )}
                </button>

                <div className="text-center pt-2 space-y-2">
                  <div className="flex items-center justify-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>256-Bit Encrypted Checkout</span>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Your electronic ticket and boarding pass QR code will be generated immediately upon confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
