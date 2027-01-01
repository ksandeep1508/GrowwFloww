import { Bell, Moon, Sun } from 'lucide-react';
import HeaderCalendar from './HeaderCalendar';
import { useApp } from '../hooks/useApp';
import { PROFILE } from '../utils/profile';

export default function Header() {
  const { theme, toggleTheme, navigate } = useApp();
  const isDark = theme === 'dark';

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#EAEAF2]/80"
      style={{
        background: 'rgba(247, 247, 255, 0.78)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <HeaderCalendar />
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <button
            type="button"
            onClick={toggleTheme}
            className="gf-desktop-theme-toggle relative w-10 h-10 rounded-xl border border-[#EAEAF2] bg-white/90 flex items-center justify-center text-[#777792] hover:text-[#5945E8] hover:border-[#DCD7FF] transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => navigate('notifications')}
            className="relative w-10 h-10 rounded-xl border border-[#EAEAF2] bg-white/90 flex items-center justify-center text-[#777792] hover:text-[#5945E8] hover:border-[#DCD7FF] transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#FF923E] rounded-full ring-2 ring-white" />
          </button>
          <div className="flex items-center gap-3 pl-3 border-l border-[#EAEAF2]">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-[#171747] leading-tight">{PROFILE.name}</p>
              <p className="text-[11px] text-[#777792]">{PROFILE.workspace}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="w-10 h-10 rounded-full bg-[#F0EDFF] border border-[#DDD7FF] flex items-center justify-center text-[#5945E8] font-semibold text-sm"
              aria-label="Open profile"
            >
              {PROFILE.initials}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
