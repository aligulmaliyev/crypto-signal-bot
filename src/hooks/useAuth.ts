import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { initTelegram } from '../utils/telegram';
import { User } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authenticate = async () => {
      try {
        const { miniApp, isInitialized } = initTelegram();

        if (isInitialized && miniApp) {
          // Get Telegram init data
          const initData = miniApp.initData;
          
          if (initData) {
            // Login with Telegram
            await api.login(initData);
            
            // Get user profile
            const profile = await api.getProfile();
            setUser(profile);
            setIsAuthenticated(true);
          }
        } else {
          // Development mode - check if token exists
          const token = localStorage.getItem('access_token');
          if (token) {
            const profile = await api.getProfile();
            setUser(profile);
            setIsAuthenticated(true);
          }
        }
      } catch (error) {
        console.error('Authentication error:', error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    authenticate();
  }, []);

  const logout = () => {
    api.clearToken();
    setUser(null);
    setIsAuthenticated(false);
  };

  const refreshProfile = async () => {
    try {
      const profile = await api.getProfile();
      setUser(profile);
    } catch (error) {
      console.error('Error refreshing profile:', error);
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    logout,
    refreshProfile,
  };
}