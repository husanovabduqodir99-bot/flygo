import { create } from 'zustand';
import { api } from '../services/api.js';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('flygo_user') || 'null'),
  token: localStorage.getItem('flygo_token'),
  isAuthenticated: !!localStorage.getItem('flygo_token'),

  login: async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      const { user, token } = res.data;
      localStorage.setItem('flygo_token', token);
      localStorage.setItem('flygo_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true });
    }
  },

  register: async (data) => {
    const res = await api.post('/auth/register', data);
    if (res.data.success) {
      const { user, token } = res.data;
      localStorage.setItem('flygo_token', token);
      localStorage.setItem('flygo_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true });
    }
  },

  logout: () => {
    localStorage.removeItem('flygo_token');
    localStorage.removeItem('flygo_user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  setUser: (user) => {
    localStorage.setItem('flygo_user', JSON.stringify(user));
    set({ user });
  },
}));

export const useBookingStore = create((set) => ({
  searchParams: {
    tripType: 'one-way',
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    flightClass: 'economy',
  },
  selectedFlight: null,
  selectedSeats: [],
  passengers: [],
  flightClass: 'economy',
  completedBooking: null,

  setSearchParams: (params) =>
    set((state) => ({ searchParams: { ...state.searchParams, ...params } })),

  setSelectedFlight: (flight) => set({ selectedFlight: flight }),

  setSelectedSeats: (seats) => set({ selectedSeats: seats }),

  setPassengers: (passengers) => set({ passengers }),

  setFlightClass: (flightClass) => set({ flightClass }),

  setCompletedBooking: (booking) => set({ completedBooking: booking }),

  resetBookingFlow: () =>
    set({
      selectedFlight: null,
      selectedSeats: [],
      passengers: [],
      flightClass: 'economy',
      completedBooking: null,
    }),
}));

export const useThemeStore = create((set) => ({
  isDark: localStorage.getItem('flygo_theme') === 'dark',
  toggleTheme: () =>
    set((state) => {
      const next = !state.isDark;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('flygo_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('flygo_theme', 'light');
      }
      return { isDark: next };
    }),
}));
