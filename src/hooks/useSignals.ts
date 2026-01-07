import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Signal, SignalStats } from '../types';

export function useSignals(activeOnly: boolean = false) {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [stats, setStats] = useState<SignalStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSignals = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const data = activeOnly 
        ? await api.getActiveSignals()
        : await api.getSignals();
      
      setSignals(data);
    } catch (err) {
      console.error('Error fetching signals:', err);
      setError('Failed to load signals');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await api.getSignalStats();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  useEffect(() => {
    fetchSignals();
    fetchStats();

    // Refresh every 30 seconds
    // ✅ Browser-də setInterval number return edir
    const interval: ReturnType<typeof setInterval> = setInterval(() => {
      fetchSignals();
      fetchStats();
    }, 30000);

    return () => clearInterval(interval);
  }, [activeOnly]);

  return {
    signals,
    stats,
    isLoading,
    error,
    refresh: fetchSignals,
  };
}