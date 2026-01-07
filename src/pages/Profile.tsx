import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { Calendar, Award, TrendingUp, LogOut, Settings, HelpCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useTranslation } from '../hooks/useTranslation';
import { api } from '../services/api';
import { UserStats } from '../types';
import { mockUserStats } from '../utils/mockData';

export const Profile = () => {
  const { user } = useStore();
  const { t } = useTranslation();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Check if using mock mode
  const isMockMode = user?.id === 'mock-user-123';

  useEffect(() => {
    const loadStats = async () => {
      try {
        if (isMockMode) {
          // ✅ Use mock data
          setStats(mockUserStats);
        } else {
          // ✅ Load real data
          const userStats = await api.getUserStats();
          setStats(userStats);
        }
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStats();
  }, [isMockMode]);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  const menuItems = [
    { icon: Settings, label: t.profile.settings, onClick: () => {} },
    { icon: HelpCircle, label: t.profile.help, onClick: () => {} },
    { 
      icon: LogOut, 
      label: t.profile.logout, 
      onClick: () => {
        if (!isMockMode) {
          api.clearToken();
        }
        window.location.reload();
      }, 
      danger: true 
    },
  ];

  return (
    <div className="pb-20 px-4">
      {/* Profile Header */}
      <div className="pt-6 pb-8 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-3xl font-bold">
            {user.firstName.charAt(0).toUpperCase()}
          </span>
        </div>
        <h2 className="text-2xl font-bold mb-1">{user.firstName}</h2>
        {user.username && (
          <p className="text-gray-400 text-sm">@{user.username}</p>
        )}
        
        {/* Subscription Badge */}
        <div className="inline-flex items-center gap-2 mt-3 bg-gradient-to-r from-yellow-600 to-orange-600 px-4 py-2 rounded-full">
          <Award className="w-4 h-4" />
          <span className="text-sm font-semibold">{user.subscriptionTier} {t.common.member}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gray-800 rounded-xl p-4">
          <Calendar className="w-5 h-5 text-blue-500 mb-2" />
          <p className="text-xs text-gray-400 mb-1">{t.profile.memberSince}</p>
          <p className="font-semibold">
            {format(new Date(user.createdAt), 'dd MMM yyyy')}
          </p>
        </div>

        <div className="bg-gray-800 rounded-xl p-4">
          <TrendingUp className="w-5 h-5 text-green-500 mb-2" />
          <p className="text-xs text-gray-400 mb-1">{t.profile.totalProfit}</p>
          <p className={`font-semibold ${
            (stats?.totalProfitLoss || 0) >= 0 ? 'text-green-500' : 'text-red-500'
          }`}>
            {isLoading ? '...' : `${(stats?.totalProfitLoss || 0) >= 0 ? '+' : ''}${stats?.totalProfitLoss.toFixed(1)}%`}
          </p>
        </div>
      </div>

      {/* Subscription Info */}
      {user.subscriptionExpiry && (
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">{t.profile.subscription}</h3>
            <span className="text-xs bg-green-600 px-2 py-1 rounded">{t.profile.active}</span>
          </div>
          <p className="text-sm text-gray-400 mb-1">
            {user.subscriptionTier} {t.profile.plan}
          </p>
          <p className="text-xs text-gray-500">
            {t.profile.expiry}: {format(new Date(user.subscriptionExpiry), 'dd MMMM yyyy')}
          </p>
          <button 
            onClick={() => window.location.href = '/subscription'}
            className="w-full mt-3 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm font-semibold transition"
          >
            {t.profile.changePlan}
          </button>
        </div>
      )}

      {/* Performance Stats */}
      {stats && !isLoading && (
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <h3 className="font-semibold mb-4">{t.profile.performance}</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">{t.profile.totalSignals}</span>
              <span className="font-semibold">{stats.totalTrades}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">{t.profile.successful}</span>
              <span className="font-semibold text-green-500">
                {Math.round((stats.totalTrades * stats.winRate) / 100)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">{t.profile.failed}</span>
              <span className="font-semibold text-red-500">
                {stats.totalTrades - Math.round((stats.totalTrades * stats.winRate) / 100)}
              </span>
            </div>
            <div className="pt-3 border-t border-gray-700">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">{t.profile.winRate}</span>
                <span className="font-bold text-green-500">{stats.winRate.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="bg-gray-800 rounded-xl overflow-hidden mb-6">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-700 transition ${
                index !== menuItems.length - 1 ? 'border-b border-gray-700' : ''
              } ${item.danger ? 'text-red-500' : ''}`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* App Info */}
      <div className="text-center text-xs text-gray-500">
        <p>{t.profile.version}</p>
        <p className="mt-1">{t.profile.madeWith}</p>
      </div>
    </div>
  );
};