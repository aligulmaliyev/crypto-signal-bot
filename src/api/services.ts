import { api } from './axios';
import { Signal, SubscriptionTier } from '../types';

export const authService = {
  loginWithTelegram: async (initData: string) => {
    const response = await api.post('/auth/telegram', { initData });
    localStorage.setItem('access_token', response.data.access_token);
    return response.data;
  },
};

export const signalsService = {
  getAll: async (): Promise<Signal[]> => {
    const response = await api.get('/signals');
    return response.data;
  },

  getActive: async (): Promise<Signal[]> => {
    const response = await api.get('/signals/active');
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/signals/stats');
    return response.data;
  },
};

export const paymentsService = {
  createPayment: async (tier: SubscriptionTier) => {
    const response = await api.post('/payments/create', { tier });
    return response.data;
  },

  verifyPayment: async (subscriptionId: string, transactionHash: string) => {
    const response = await api.post('/payments/verify', {
      subscriptionId,
      transactionHash,
    });
    return response.data;
  },

  getHistory: async () => {
    const response = await api.get('/payments/history');
    return response.data;
  },
};

export const usersService = {
  getProfile: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/users/stats');
    return response.data;
  },
};