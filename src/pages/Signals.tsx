import { useState } from 'react';
import { useStore } from '../store/useStore';
import { SignalCard } from '../components/SignalCard';
import { Filter, Search } from 'lucide-react';
import { Signal } from '../types';
import { useTranslation } from '../hooks/useTranslation';

export const Signals = () => {
  const { signals, user, refreshSignals } = useStore();
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'CLOSED'>('ALL');
  const [search, setSearch] = useState('');

  const filteredSignals = signals.filter(signal => {
    // Filter by status
    if (filter === 'ACTIVE') {
      const activeStatuses = ['ACTIVE', 'HIT_TP1', 'HIT_TP2', 'HIT_TP3'];
      if (!activeStatuses.includes(signal.status)) return false;
    }
    if (filter === 'CLOSED') {
      if (!['CLOSED', 'STOPPED'].includes(signal.status)) return false;
    }
    
    // Filter by search
    if (search && !signal.coin.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  const canViewSignal = (signal: Signal) => {
    if (!user) return false;
    return signal.visibleTo.includes(user.subscriptionTier);
  };

  const handleRecordResult = async () => {
    await refreshSignals();
  };

  return (
    <div className="pb-20 px-4">
      {/* Header */}
      <div className="pt-4 pb-2">
        <h2 className="text-2xl font-bold mb-4">{t.signals.title}</h2>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t.signals.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-800 pl-10 pr-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {(['ALL', 'ACTIVE', 'CLOSED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                filter === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {t.signals[tab.toLowerCase() as 'all' | 'active' | 'closed']}
            </button>
          ))}
        </div>
      </div>

      {/* Signals List */}
      <div className="space-y-3">
        {filteredSignals.length > 0 ? (
          filteredSignals.map((signal) => (
            <div key={signal.id}>
              {canViewSignal(signal) ? (
                <SignalCard signal={signal} onRecordResult={handleRecordResult} />
              ) : (
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 text-center border-2 border-dashed border-gray-700">
                  <div className="mb-3">🔒</div>
                  <p className="font-semibold mb-1">{t.signals.premiumSignal}</p>
                  <p className="text-xs text-gray-400 mb-3">
                    {t.signals.premiumDesc}
                  </p>
                  <button 
                    onClick={() => window.location.href = '/subscription'}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                  >
                    {t.signals.upgrade}
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-400">
            <Filter className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>{t.signals.noSignals}</p>
          </div>
        )}
      </div>
    </div>
  );
};