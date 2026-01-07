export enum SubscriptionTier {
  FREE = 'FREE',
  BASIC = 'BASIC',
  PRO = 'PRO',
  VIP = 'VIP',
}

export interface User {
  id: string;
  telegramId: number;
  firstName: string;
  lastName?: string;
  username?: string;
  languageCode?: string;
  subscriptionTier: SubscriptionTier;
  subscriptionExpiry?: Date | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Signal {
  id: string;
  coin: string;
  type: 'LONG' | 'SHORT';
  entry: number;
  targets: number[];
  stopLoss: number;
  currentPrice: number | null;
  hitTargets: number[];
  status: 'ACTIVE' | 'HIT_TP1' | 'HIT_TP2' | 'HIT_TP3' | 'STOPPED' | 'CLOSED';
  leverage?: number;
  analysis?: string;
  isPremium: boolean;
  visibleTo: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  tier: SubscriptionTier;
  amount: number;
  currency: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  transactionHash?: string;
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  createdAt: Date;
}

export interface UserStats {
  totalTrades: number;
  winRate: number;
  totalProfitLoss: number;
  bestTrade: number;
  worstTrade: number;
}

export interface SignalStats {
  total: number;
  active: number;
  closed: number;
  stopped: number;
  winRate: number;
}

export interface SubscriptionPlan {
  tier: SubscriptionTier;
  name?: string;
  price: number;
  signalsPerDay: number;
  coinPairs: number;
  features: string[];
}

export interface Notification {
  id: string;
  type: 'signal' | 'payment' | 'target_hit' | 'stop_loss' | 'subscription';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: unknown;
}