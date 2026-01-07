import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import { api } from './services/api';
import { initTelegram } from './utils/telegram';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Signals } from './pages/Signals';
import { Subscription } from './pages/Subscription';
import { Profile } from './pages/Profile';
import { createMockUser, createMockSignals } from './utils/mockData';

// ✅ Environment check
const isDevelopment = import.meta.env.DEV;
const ENABLE_MOCK_MODE = isDevelopment;

function App() {
  const { user, setUser, refreshSignals, refreshActiveSignals, setSignals, setActiveSignals } = useStore();
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [useMockMode, setUseMockMode] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  // ✅ Mock Mode Handler
  const handleUseMockMode = () => {
    if (!ENABLE_MOCK_MODE) return;
    
    console.log('🧪 Activating Mock Mode...');
    
    // Set mock user
    const mockUser = createMockUser();
    setUser(mockUser);
    
    // Set mock signals
    const mockSignals = createMockSignals();
    setSignals(mockSignals);
    setActiveSignals(mockSignals.filter(s => s.status === 'ACTIVE'));
    
    // Update states
    setUseMockMode(true);
    setAuthError(null);
    setIsLoading(false);
    setHasInitialized(true);
    
    console.log('✅ Mock Mode activated');
  };

  useEffect(() => {
    // ✅ Skip if already initialized (prevents re-running)
    if (hasInitialized) {
      return;
    }

    const authenticate = async () => {
      try {
        console.log('🔐 Starting authentication...');
        
        // Initialize Telegram WebApp
        const telegram = initTelegram();
        
        if (telegram.isInitialized && telegram.miniApp) {
          console.log('📱 Telegram WebApp detected');
          const initData = telegram.miniApp.initData;
          
          if (initData) {
            // ✅ Real Telegram authentication
            console.log('🔑 Logging in with Telegram...');
            const { user: authUser } = await api.login(initData);
            setUser(authUser);
            
            // Load real data from API
            await Promise.all([
              refreshSignals(),
              refreshActiveSignals(),
            ]);
            
            setHasInitialized(true);
            console.log('✅ Authenticated successfully');
          } else {
            setAuthError('No Telegram data available');
          }
        } else {
          console.log('💻 Not in Telegram, checking for token...');
          
          // Development mode - check for existing token
          const token = api.getToken();
          if (token) {
            try {
              // ✅ Try to use real API if token exists
              console.log('🔑 Using existing token...');
              const profile = await api.getProfile();
              setUser(profile);
              
              // Load real data
              await Promise.all([
                refreshSignals(),
                refreshActiveSignals(),
              ]);
              
              setHasInitialized(true);
              console.log('✅ Authenticated with token');
            } catch (error) {
              console.error('❌ Token invalid:', error);
              api.clearToken();
              setAuthError('Token expired - Use mock mode for development');
            }
          } else {
            console.log('⚠️ No token found');
            setAuthError('No authentication available');
          }
        }
      } catch (error) {
        console.error('❌ Authentication error:', error);
        setAuthError((error instanceof Error && error.message) || 'Authentication failed');
      } finally {
        setIsLoading(false);
      }
    };

    authenticate();
  }, [hasInitialized]); // ✅ Only run once or when hasInitialized changes

  // ✅ Separate effect for data refresh
  useEffect(() => {
    if (!user || useMockMode || !hasInitialized) return;

    console.log('🔄 Setting up data refresh interval...');
    
    // Refresh data every 30 seconds (only for real API mode)
    const interval: ReturnType<typeof setInterval> = setInterval(() => {
      console.log('🔄 Refreshing active signals...');
      refreshActiveSignals();
    }, 30000);

    return () => {
      console.log('🛑 Clearing refresh interval');
      clearInterval(interval);
    };
  }, [user, useMockMode, hasInitialized, refreshActiveSignals]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (authError || !user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-xl font-bold text-white mb-2">Authentication Required</h2>
          <p className="text-gray-400 mb-4">
            {authError || 'Please open this app from Telegram'}
          </p>
          
          {/* ✅ Development-only mock mode */}
          {ENABLE_MOCK_MODE ? (
            <>
              <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4 text-left mb-6">
                <p className="text-yellow-200 text-sm mb-2">🧪 Development Mode</p>
                <p className="text-yellow-300 text-xs">
                  This app requires Telegram authentication.
                  <br />For testing, you can use mock mode with sample data.
                </p>
              </div>
              
              <button
                onClick={handleUseMockMode}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg"
              >
                🧪 Use Mock Mode
              </button>
              <p className="text-xs text-gray-500 mt-3">
                Sample data for testing purposes only
              </p>
            </>
          ) : (
            // ✅ Production - no mock mode option
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-sm text-gray-400">
                Please open this app from Telegram to continue.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 text-white">
        <Header user={user} />
        
        {/* ✅ Mock Mode Indicator (development only) */}
        {useMockMode && ENABLE_MOCK_MODE && (
          <div className="bg-yellow-600 text-black px-4 py-2 text-center text-sm font-semibold">
            🧪 MOCK MODE - Development Testing
          </div>
        )}
        
        <main className="pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signals" element={<Signals />} />
            <Route path="/subscription" element={<Subscription />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;