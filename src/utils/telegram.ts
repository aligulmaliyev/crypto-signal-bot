// src/utils/telegram.ts

export const initTelegram = () => {
  try {
    // Check if running in Telegram
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      // Initialize Telegram WebApp
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
      
      // Set theme
      const theme = window.Telegram.WebApp.themeParams;
      if (theme.bg_color) {
        window.Telegram.WebApp.setBackgroundColor(theme.bg_color);
      }
      
      return {
        miniApp: window.Telegram.WebApp,
        isInitialized: true
      };
    }

    // For development/testing outside Telegram
    console.log('Running outside Telegram environment');
    return {
      miniApp: null,
      isInitialized: false
    };
  } catch (error) {
    console.error('Telegram initialization error:', error);
    return {
      miniApp: null,
      isInitialized: false
    };
  }
};

export const getTelegramUser = () => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp?.initDataUnsafe?.user) {
    return window.Telegram.WebApp.initDataUnsafe.user;
  }
  
  // Mock data for development
  return {
    id: 123456,
    first_name: 'Ali',
    username: 'alidev'
  };
};

export const getTelegramTheme = () => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp?.themeParams) {
    return window.Telegram.WebApp.themeParams;
  }
  
  // Default theme
  return {
    bg_color: '#1a1a1a',
    text_color: '#ffffff',
    hint_color: '#9ca3af',
    button_color: '#3b82f6',
    button_text_color: '#ffffff',
  };
};

export const closeTelegramApp = () => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    window.Telegram.WebApp.close();
  }
};

export const showTelegramAlert = (message: string) => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    window.Telegram.WebApp.showAlert(message);
  } else {
    alert(message);
  }
};

export const hapticFeedback = (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error') => {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp?.HapticFeedback) {
    switch (type) {
      case 'light':
      case 'medium':
      case 'heavy':
        window.Telegram.WebApp.HapticFeedback.impactOccurred(type);
        break;
      case 'success':
      case 'warning':
      case 'error':
        window.Telegram.WebApp.HapticFeedback.notificationOccurred(type);
        break;
    }
  }
};