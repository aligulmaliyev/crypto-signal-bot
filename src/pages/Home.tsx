import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { SignalCard } from '../components/SignalCard';
import { TrendingUp, Award, Target, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { api } from '../services/api';
import { SignalStats, UserStats } from '../types';
import { mockUserStats, mockSignalStats } from '../utils/mockData';

export const Home = () => {
  const { user, activeSignals, refreshActiveSignals } = useStore();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [signalStats, setSignalStats] = useState<SignalStats | null>(null);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Check if using mock mode
  const isMockMode = user?.id === 'mock-user-123';

  useEffect(() => {
    const loadStats = async () => {
      try {
        if (isMockMode) {
          // ✅ Use mock data in development
          setSignalStats(mockSignalStats);
          setUserStats(mockUserStats);
        } else {
          // ✅ Load real data from API
          const [signals, userStatsData] = await Promise.all([
            api.getSignalStats(),
            api.getUserStats(),
          ]);
          setSignalStats(signals);
          setUserStats(userStatsData);
        }
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStats();
  }, [isMockMode]);

  const handleRecordResult = async () => {
    if (!isMockMode) {
      await Promise.all([
        refreshActiveSignals(),
        api.getUserStats().then(setUserStats),
      ]);
    }
  };

  return (
    <div className="pb-20">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-b-3xl">
        <h2 className="text-2xl font-bold mb-2">
          {t.home.welcome}, {user?.firstName || 'Trader'}!
        </h2>
        <p className="text-sm text-gray-200">
          {activeSignals.length} {t.home.activeSignals}
        </p>
      </div>

      {/* Stats Cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 px-4 -mt-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 shadow-lg animate-pulse">
              <div className="h-4 bg-gray-700 rounded mb-2"></div>
              <div className="h-8 bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4 -mt-6">
          <div className="bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-gray-400">{t.home.winRate}</span>
            </div>
            <p className="text-2xl font-bold text-green-500">
              {userStats?.winRate.toFixed(1)}%
            </p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-yellow-500" />
              <span className="text-xs text-gray-400">{t.home.totalSignals}</span>
            </div>
            <p className="text-2xl font-bold">{signalStats?.total || 0}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-gray-400">{t.home.active}</span>
            </div>
            <p className="text-2xl font-bold text-blue-500">{signalStats?.active || 0}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-purple-500" />
              <span className="text-xs text-gray-400">{t.home.avgProfit}</span>
            </div>
            <p className={`text-2xl font-bold ${
              (userStats?.totalProfitLoss || 0) >= 0 ? 'text-green-500' : 'text-red-500'
            }`}>
              {(userStats?.totalProfitLoss || 0) >= 0 ? '+' : ''}
              {userStats?.totalProfitLoss.toFixed(1)}%
            </p>
          </div>
        </div>
      )}

      {/* Subscription Banner */}
      {user?.subscriptionTier === 'FREE' && (
        <div className="mx-4 mt-6 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-4">
          <h3 className="font-bold mb-1">{t.home.upgradeTitle}</h3>
          <p className="text-xs text-gray-200 mb-3">
            {t.home.upgradeDesc}
          </p>
          <button 
            onClick={() => navigate('/subscription')}
            className="bg-white text-red-600 px-4 py-2 rounded-lg text-sm font-semibold w-full"
          >
            {t.home.viewPlans}
          </button>
        </div>
      )}

      {/* Active Signals */}
      <div className="px-4 mt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">{t.home.activeSignalsTitle}</h3>
          <button 
            onClick={() => navigate('/signals')}
            className="text-sm text-blue-500"
          >
            {t.home.viewAll}
          </button>
        </div>

        <div className="space-y-3">
          {activeSignals.length > 0 ? (
            activeSignals.slice(0, 3).map((signal) => (
              <SignalCard 
                key={signal.id} 
                signal={signal}
                onRecordResult={handleRecordResult}
              />
            ))
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>{t.home.noSignals}</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-6">
        <h3 className="text-lg font-bold mb-4">{t.home.quickActions}</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => navigate('/signals')}
            className="bg-gray-800 p-4 rounded-xl text-left hover:bg-gray-700 transition"
          >
            <TrendingUp className="w-6 h-6 text-green-500 mb-2" />
            <p className="font-semibold">{t.nav.signals}</p>
            <p className="text-xs text-gray-400">{t.home.allSignals}</p>
          </button>
          
          <button 
            onClick={() => navigate('/subscription')}
            className="bg-gray-800 p-4 rounded-xl text-left hover:bg-gray-700 transition"
          >
            <Award className="w-6 h-6 text-yellow-500 mb-2" />
            <p className="font-semibold">{t.home.premium}</p>
            <p className="text-xs text-gray-400">{t.home.explorePlans}</p>
          </button>
        </div>
      </div>
    </div>
  );
};