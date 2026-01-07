import { User, Signal, SubscriptionTier } from '../types';

export const createMockUser = (): User => ({
  id: 'mock-user-123',
  telegramId: 123456789,
  firstName: 'Ali',
  lastName: 'Developer',
  username: 'alidev',
  languageCode: 'az',
  subscriptionTier: SubscriptionTier.PRO,
  subscriptionExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
  isActive: true,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date(),
});

export const createMockSignals = (): Signal[] => [
  {
    id: 'mock-signal-1',
    coin: 'BTC/USDT',
    type: 'LONG',
    entry: 43250,
    targets: [43800, 44500, 45200],
    stopLoss: 42800,
    leverage: 5,
    status: 'ACTIVE',
    currentPrice: 43680,
    hitTargets: [0],
    analysis: 'Strong support at 43k level, bullish divergence on RSI. Expected breakout above 44k.',
    isPremium: false,
    visibleTo: ['FREE', 'BASIC', 'PRO', 'VIP'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mock-signal-2',
    coin: 'ETH/USDT',
    type: 'SHORT',
    entry: 2480,
    targets: [2450, 2420, 2390],
    stopLoss: 2510,
    leverage: 3,
    status: 'ACTIVE',
    currentPrice: 2465,
    hitTargets: [0],
    analysis: 'Resistance at 2500, bearish engulfing pattern. Target 2400 support level.',
    isPremium: false,
    visibleTo: ['FREE', 'BASIC', 'PRO', 'VIP'],
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mock-signal-3',
    coin: 'SOL/USDT',
    type: 'LONG',
    entry: 98.50,
    targets: [100.20, 102.50, 105.00],
    stopLoss: 96.80,
    leverage: 4,
    status: 'HIT_TP2',
    currentPrice: 102.80,
    hitTargets: [0, 1],
    analysis: 'Breakout from consolidation, momentum building. Next target 105.',
    isPremium: true,
    visibleTo: ['PRO', 'VIP'],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mock-signal-4',
    coin: 'AVAX/USDT',
    type: 'LONG',
    entry: 35.20,
    targets: [36.50, 37.80, 39.00],
    stopLoss: 34.00,
    leverage: 5,
    status: 'ACTIVE',
    currentPrice: 35.85,
    hitTargets: [],
    analysis: 'Support level holding, RSI oversold. Good risk/reward setup.',
    isPremium: true,
    visibleTo: ['BASIC', 'PRO', 'VIP'],
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mock-signal-5',
    coin: 'MATIC/USDT',
    type: 'SHORT',
    entry: 0.9850,
    targets: [0.9650, 0.9450, 0.9200],
    stopLoss: 1.0050,
    status: 'CLOSED',
    currentPrice: 0.9180,
    hitTargets: [0, 1, 2],
    analysis: 'All targets hit. Great trade! 6.8% profit.',
    isPremium: false,
    visibleTo: ['FREE', 'BASIC', 'PRO', 'VIP'],
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
  },
  {
    id: 'mock-signal-6',
    coin: 'LINK/USDT',
    type: 'LONG',
    entry: 14.80,
    targets: [15.20, 15.60, 16.00],
    stopLoss: 14.40,
    leverage: 3,
    status: 'STOPPED',
    currentPrice: 14.35,
    hitTargets: [],
    analysis: 'Stop loss hit. Market conditions changed.',
    isPremium: true,
    visibleTo: ['PRO', 'VIP'],
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(), // 1.5 days ago
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
];

export const mockUserStats = {
  totalTrades: 45,
  winRate: 68.9,
  totalProfitLoss: 24.5,
  bestTrade: 15.3,
  worstTrade: -8.2,
};

export const mockSignalStats = {
  total: 156,
  active: 12,
  closed: 107,
  stopped: 37,
  winRate: 68.5,
};