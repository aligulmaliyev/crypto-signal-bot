import { useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import { hapticFeedback, showTelegramAlert } from '../utils/telegram';

interface Notification {
  id: string;
  type: 'signal' | 'payment' | 'target_hit' | 'stop_loss' | 'subscription';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: unknown;
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Load notifications from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setNotifications(parsed);
        setUnreadCount(parsed.filter((n: Notification) => !n.read).length);
      } catch (error) {
        console.error('Error loading notifications:', error);
      }
    }
  }, []);

  // Save to localStorage whenever notifications change
  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Poll for new signals
  useEffect(() => {
    const checkForNewSignals = async () => {
      try {
        const signals = await api.getActiveSignals();
        const lastSignalId = localStorage.getItem('lastSignalId');

        if (signals.length > 0 && signals[0].id !== lastSignalId) {
          const newSignal = signals[0];
          localStorage.setItem('lastSignalId', newSignal.id);

          // Add notification
          addNotification({
            type: 'signal',
            title: `📈 New ${newSignal.type} Signal!`,
            message: `${newSignal.coin} - Entry: $${newSignal.entry}`,
            data: newSignal,
          });

          // Haptic feedback
          hapticFeedback('success');
        }
      } catch (error) {
        console.error('Error checking for new signals:', error);
      }
    };

    // Initial check
    checkForNewSignals();

    // Poll every 30 seconds
    // ✅ Browser-də setInterval number return edir
    const intervalId: ReturnType<typeof setInterval> = setInterval(checkForNewSignals, 30000);

    return () => clearInterval(intervalId);
  }, []); // ✅ addNotification dependency removed to avoid re-creating interval

  const addNotification = useCallback(
    (data: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
      const notification: Notification = {
        id: Date.now().toString(),
        timestamp: new Date(),
        read: false,
        ...data,
      };

      setNotifications((prev) => [notification, ...prev]);
      setUnreadCount((prev) => prev + 1);

      // Show alert for important notifications
      if (data.type === 'signal' || data.type === 'payment') {
        showTelegramAlert(`${notification.title}\n${notification.message}`);
      }
    },
    []
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
    setUnreadCount(0);
    localStorage.removeItem('notifications');
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => {
      const notification = prev.find((n) => n.id === id);
      if (notification && !notification.read) {
        setUnreadCount((count) => Math.max(0, count - 1));
      }
      return prev.filter((n) => n.id !== id);
    });
  }, []);

  return {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
    removeNotification,
  };
}