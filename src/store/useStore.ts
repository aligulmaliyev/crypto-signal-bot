import { create } from 'zustand';
import { User, Signal, SubscriptionTier } from '../types';
import { api } from '../services/api';

interface AppState {
  // User
  user: User | null;
  setUser: (user: User | null) => void;
  updateSubscription: (tier: SubscriptionTier, expiry: Date) => void;
  refreshUser: () => Promise<void>;

  // Signals
  signals: Signal[];
  activeSignals: Signal[];
  setSignals: (signals: Signal[]) => void;
  setActiveSignals: (signals: Signal[]) => void;
  refreshSignals: () => Promise<void>;
  refreshActiveSignals: () => Promise<void>;

  // Loading states
  isLoadingUser: boolean;
  isLoadingSignals: boolean;

  // Errors
  error: string | null;
  setError: (error: string | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // User
  user: null,
  isLoadingUser: false,
  
  setUser: (user) => set({ user }),
  
  updateSubscription: (tier, expiry) => {
    const currentUser = get().user;
    if (currentUser) {
      set({
        user: {
          ...currentUser,
          subscriptionTier: tier,
          subscriptionExpiry: expiry,
        },
      });
    }
  },

  refreshUser: async () => {
    try {
      set({ isLoadingUser: true, error: null });
      const user = await api.getProfile();
      set({ user, isLoadingUser: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : String(error), isLoadingUser: false });
      console.error('Error refreshing user:', error);
    }
  },

  // Signals
  signals: [],
  activeSignals: [],
  isLoadingSignals: false,

  setSignals: (signals) => set({ signals }),
  setActiveSignals: (signals) => set({ activeSignals: signals }),

  refreshSignals: async () => {
    try {
      set({ isLoadingSignals: true, error: null });
      const signals = await api.getSignals();
      set({ signals, isLoadingSignals: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : String(error), isLoadingSignals: false });
      console.error('Error refreshing signals:', error);
    }
  },

  refreshActiveSignals: async () => {
    try {
      set({ isLoadingSignals: true, error: null });
      const activeSignals = await api.getActiveSignals();
      set({ activeSignals, isLoadingSignals: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : String(error), isLoadingSignals: false });
      console.error('Error refreshing active signals:', error);
    }
  },

  // Errors
  error: null,
  setError: (error) => set({ error }),
}));