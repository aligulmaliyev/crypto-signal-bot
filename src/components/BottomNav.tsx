import { Home, TrendingUp, CreditCard, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const navItems = [
    { path: '/', icon: Home, label: t.nav.home },
    { path: '/signals', icon: TrendingUp, label: t.nav.signals },
    { path: '/subscription', icon: CreditCard, label: t.nav.subscription },
    { path: '/profile', icon: User, label: t.nav.profile },
  ];

  return (
    <nav className="bg-gray-900 border-t border-gray-800 px-4 py-2 fixed bottom-0 left-0 right-0">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition ${
                isActive ? 'text-blue-500' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};