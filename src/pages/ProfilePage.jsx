import { Moon, ShieldCheck, Sun, User } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { PROFILE } from '../utils/profile';

export default function ProfilePage({ variant = 'desktop' }) {
  const { stats, theme } = useApp();
  const isDark = theme === 'dark';
  const ThemeIcon = isDark ? Moon : Sun;
  const themeLabel = isDark ? 'Dark mode is on' : 'Light mode is on';

  if (variant === 'mobile') {
    return (
      <div className="gf-view">
        <section className="gf-card gf-profile-card">
          <div className="gf-profile-top">
            <span className="gf-avatar">{PROFILE.initials}</span>
            <div>
              <h2>{PROFILE.name}</h2>
              <p>{PROFILE.workspace}</p>
            </div>
          </div>
          <div className="gf-summary-grid gf-profile-stats">
            <div className="gf-stat"><strong className="gf-stat-value">{stats.total}</strong><span className="gf-stat-label">Tasks</span></div>
            <div className="gf-stat"><strong className="gf-stat-value">{stats.completed}</strong><span className="gf-stat-label">Completed</span></div>
            <div className="gf-stat"><strong className="gf-stat-value">{stats.overall}%</strong><span className="gf-stat-label">Overall</span></div>
          </div>
        </section>

        <section className="gf-card">
          <div className="gf-card-head">
            <div>
              <h2>Preferences</h2>
              <p>Stored on this device.</p>
            </div>
          </div>
          <div className="gf-pref-row">
            <span className="gf-pref-icon"><ThemeIcon size={16} /></span>
            <div><strong>Appearance</strong><p>{themeLabel}</p></div>
          </div>
          <div className="gf-pref-row">
            <span className="gf-pref-icon"><User size={16} /></span>
            <div><strong>Account</strong><p>{PROFILE.workspace}</p></div>
          </div>
          <div className="gf-pref-row">
            <span className="gf-pref-icon"><ShieldCheck size={16} /></span>
            <div><strong>Privacy</strong><p>Your tasks stay on this device</p></div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F0EDFF] border border-[#DDD7FF] flex items-center justify-center text-[#5945E8] font-bold text-xl">
            {PROFILE.initials}
          </div>
          <div>
            <h3 className="text-[17px] font-semibold text-[#171747]">{PROFILE.name}</h3>
            <p className="text-sm text-[#777792] mt-0.5">{PROFILE.workspace}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: 'Tasks', value: stats.total },
            { label: 'Completed', value: stats.completed },
            { label: 'Overall', value: `${stats.overall}%` },
          ].map((item) => (
            <div key={item.label} className="bg-[#FAFAFF] border border-[#EFEFF6] rounded-xl p-4 text-center">
              <p className="text-xs text-[#777792] font-medium uppercase tracking-wide">{item.label}</p>
              <p className="text-lg font-semibold text-[#171747] mt-1 tabular-nums">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6">
        <h3 className="text-[17px] font-semibold text-[#171747]">Preferences</h3>
        <p className="text-sm text-[#777792] mt-1">Stored on this device.</p>

        <div className="mt-5 divide-y divide-[#F0F0F6]">
          <div className="flex items-center gap-4 py-3">
            <span className="w-10 h-10 rounded-xl bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center flex-shrink-0">
              <ThemeIcon size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#171747]">Appearance</p>
              <p className="text-xs text-[#777792] mt-0.5">{themeLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-3">
            <span className="w-10 h-10 rounded-xl bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center flex-shrink-0">
              <User size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#171747]">Account</p>
              <p className="text-xs text-[#777792] mt-0.5">{PROFILE.workspace}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-3">
            <span className="w-10 h-10 rounded-xl bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#171747]">Privacy</p>
              <p className="text-xs text-[#777792] mt-0.5">Your tasks stay on this device</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
