import { BarChart3, History, LayoutDashboard, User } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

const TABS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'history', label: 'History', icon: History },
  { key: 'profile', label: 'Profile', icon: User },
];

export default function LiquidBottomNav() {
  const { activePage, navigate, theme } = useApp();
  const activeIndex = Math.max(0, TABS.findIndex((tab) => tab.key === activePage));
  const navClass = theme === 'dark' ? 'gf-bottom-nav gf-dark' : 'gf-bottom-nav';

  return (
    <nav className={navClass} aria-label="Primary navigation">
      <div className="gf-nav-inner">
        <span
          className="gf-nav-capsule"
          aria-hidden="true"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            className={activePage === key ? 'gf-nav-item is-active' : 'gf-nav-item'}
            onClick={() => navigate(key)}
            aria-current={activePage === key ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={activePage === key ? 2.3 : 1.8} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
