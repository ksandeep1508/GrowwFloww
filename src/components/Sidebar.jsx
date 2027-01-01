import {
  LayoutDashboard,
  BarChart3,
  History,
  Bell,
  User,
} from 'lucide-react';
import { useApp } from '../hooks/useApp';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
  { label: 'Analytics', icon: BarChart3, page: 'analytics' },
  { label: 'History', icon: History, page: 'history' },
  { label: 'Notifications', icon: Bell, page: 'notifications' },
  { label: 'Profile', icon: User, page: 'profile' },
];

export default function Sidebar() {
  const { activePage, navigate } = useApp();

  return (
    <aside className="w-full lg:w-[250px] lg:min-h-screen bg-white border-b lg:border-b-0 lg:border-r border-[#EAEAF2] flex flex-col">
      <div className="px-6 py-6 border-b border-[#F0F0F6]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#5945E8] flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <div>
            <h1 className="text-[20px] font-bold text-[#171747] leading-tight tracking-tight">
              GrowwFloww
            </h1>
            <p className="text-[11px] text-[#777792] mt-0.5 tracking-wide">
              Plan • Do • Grow
            </p>
          </div>
        </div>
      </div>

      <nav className="px-3 py-4 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.page;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.page)}
              className={[
                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap text-left',
                isActive
                  ? 'bg-[#F0EDFF] text-[#5945E8]'
                  : 'text-[#777792] hover:bg-[#F7F7FF] hover:text-[#171747]',
              ].join(' ')}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="hidden lg:block mt-auto px-6 py-6">
        <div className="bg-[#F7F7FF] border border-[#ECECF5] rounded-2xl p-4">
          <p className="text-xs font-semibold text-[#171747]">Stay consistent</p>
          <p className="text-[11px] text-[#777792] mt-1 leading-relaxed">
            Small daily progress builds meaningful results.
          </p>
        </div>
      </div>
    </aside>
  );
}
