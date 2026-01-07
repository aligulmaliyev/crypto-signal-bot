import axios, { AxiosInstance, AxiosError } from 'axios';
import { User, Signal, Subscription, UserStats, SignalStats, SubscriptionTier } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Load token from localStorage
    this.token = localStorage.getItem('access_token');
    if (this.token) {
      this.api.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
    }

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          this.clearToken();
          window.location.href = '/';
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('access_token', token);
    this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('access_token');
    delete this.api.defaults.headers.common['Authorization'];
  }

  getToken() {
    return this.token;
  }

  // ==================== AUTH ====================
  async login(initData: string): Promise<{ access_token: string; user: User }> {
    const response = await this.api.post('/auth/telegram', { initData });
    this.setToken(response.data.access_token);
    return response.data;
  }

  // ==================== USER ====================
  async getProfile(): Promise<User> {
    const response = await this.api.get('/users/me');
    return response.data;
  }

  async getUserStats(): Promise<UserStats> {
    const response = await this.api.get('/users/stats');
    return response.data;
  }

  async getSignalResults(limit = 20): Promise<unknown[]> {
    const response = await this.api.get(`/users/signal-results?limit=${limit}`);
    return response.data;
  }

  async recordSignalResult(data: {
    signalId: string;
    result: 'WIN' | 'LOSS' | 'BREAKEVEN';
    profitLossPercentage: number;
    entryPrice: number;
    exitPrice: number;
  }) {
    const response = await this.api.post('/users/record-result', data);
    return response.data;
  }

  // ==================== SIGNALS ====================
  async getSignals(): Promise<Signal[]> {
    const response = await this.api.get('/signals');
    return response.data;
  }

  async getActiveSignals(): Promise<Signal[]> {
    const response = await this.api.get('/signals/active');
    return response.data;
  }

  async getSignalById(id: string): Promise<Signal> {
    const response = await this.api.get(`/signals/${id}`);
    return response.data;
  }

  async getSignalStats(): Promise<SignalStats> {
    const response = await this.api.get('/signals/stats');
    return response.data;
  }

  // ==================== PAYMENTS ====================
  async createPayment(tier: SubscriptionTier): Promise<{
    subscriptionId: string;
    amount: number;
    currency: string;
    paymentLink: string;
    merchantWallet: string;
  }> {
    const response = await this.api.post('/payments/create', { tier });
    return response.data;
  }

  async verifyPayment(subscriptionId: string, transactionHash: string): Promise<{
    success: boolean;
    message: string;
    amount?: number;
  }> {
    const response = await this.api.post('/payments/verify', {
      subscriptionId,
      transactionHash,
    });
    return response.data;
  }

  async getPaymentHistory(): Promise<Subscription[]> {
    const response = await this.api.get('/payments/history');
    return response.data;
  }

  async getPaymentStatus(subscriptionId: string): Promise<Subscription> {
    const response = await this.api.get(`/payments/status/${subscriptionId}`);
    return response.data;
  }

  // ==================== SUBSCRIPTIONS ====================
  async getMySubscriptions(): Promise<Subscription[]> {
    const response = await this.api.get('/subscriptions/my');
    return response.data;
  }

  async getActiveSubscription(): Promise<Subscription | null> {
    const response = await this.api.get('/subscriptions/active');
    return response.data;
  }

  async disableAutoRenew(subscriptionId: string) {
    const response = await this.api.put(`/subscriptions/${subscriptionId}/auto-renew/disable`);
    return response.data;
  }

  async enableAutoRenew(subscriptionId: string) {
    const response = await this.api.put(`/subscriptions/${subscriptionId}/auto-renew/enable`);
    return response.data;
  }
}

export const api = new ApiService();