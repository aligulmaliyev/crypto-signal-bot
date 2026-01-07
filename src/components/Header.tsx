import { User } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Bell, Menu } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

interface HeaderProps {
  user: User | null;
}

export const Header = ({ user }: HeaderProps) => {
  const { t } = useTranslation();
  
  return (
    <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 sticky top-0 z-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">Crypto Signals</h1>
          {user && (
            <p className="text-xs text-gray-400">
              {user.subscriptionTier} {t.common.member}
            </p>
          )}
        </div>
        
        <div className="flex gap-3">
          <LanguageSwitcher />
          <button className="p-2 hover:bg-gray-800 rounded-lg transition">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-gray-800 rounded-lg transition">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};