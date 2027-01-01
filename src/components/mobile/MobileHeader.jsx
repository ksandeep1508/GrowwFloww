import { useEffect, useMemo, useState } from 'react';
import { Bell, CalendarDays, ChevronDown, Clock, Moon, Sun } from 'lucide-react';
import { getGreeting } from '../../utils/progressUtils';
import { PROFILE } from '../../utils/profile';
import { useApp } from '../../hooks/useApp';
import MobileCalendar from './MobileCalendar';

function readTimezone() {
  try {
    return window.localStorage.getItem('growwfloww.timezone') || 'local';
  } catch {
    return 'local';
  }
}

export default function MobileHeader() {
  const { navigate, theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';
  const [now, setNow] = useState(() => new Date());
  const [timeZone, setTimeZone] = useState(readTimezone);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const zone = useMemo(
    () => (timeZone === 'local' ? Intl.DateTimeFormat().resolvedOptions().timeZone : timeZone),
    [timeZone],
  );

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const dateLabel = useMemo(
    () => new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(now),
    [now, zone],
  );

  const weekdayLabel = useMemo(
    () => new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'long' }).format(now),
    [now, zone],
  );

  const timeLabel = useMemo(
    () => new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(now),
    [now, zone],
  );

  return (
    <header className="gf-header">
      <div className="gf-header-top">
        <div className="gf-brand">
          <span className="gf-brand-mark" aria-hidden="true">G</span>
          <span className="gf-brand-name">GrowwFloww</span>
        </div>

        <div className="gf-header-right">
          <button
            type="button"
            className={`gf-date-chip${calendarOpen ? ' is-open' : ''}`}
            onClick={() => setCalendarOpen((v) => !v)}
            aria-expanded={calendarOpen}
            aria-label="Open calendar and clock"
          >
            <CalendarDays size={14} strokeWidth={2} />
            <span>{dateLabel}</span>
            <ChevronDown
              size={13}
              strokeWidth={2.2}
              className={calendarOpen ? 'gf-chevron is-open' : 'gf-chevron'}
            />
          </button>
          <span className="gf-clock" aria-label="Live clock">
            <Clock size={13} strokeWidth={2} />
            <span>{timeLabel}</span>
          </span>
          <button
            type="button"
            className={`gf-theme-toggle${isDark ? ' is-dark' : ''}`}
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Sun size={16} strokeWidth={2.2} className="gf-icon-sun" />
            <Moon size={16} strokeWidth={2.2} className="gf-icon-moon" />
          </button>
          <button
            type="button"
            className="gf-header-bell"
            onClick={() => navigate('notifications')}
            aria-label="Notifications"
          >
            <Bell size={15} strokeWidth={2} />
            <span className="gf-header-bell-dot" />
          </button>
        </div>
      </div>

      <div className="gf-greeting">
        <h1>{getGreeting(now)}, {PROFILE.name}! <span aria-hidden="true">👋</span></h1>
        <p>{weekdayLabel}, {dateLabel} &bull; Plan your tasks and make today count.</p>
      </div>

      {calendarOpen && (
        <MobileCalendar
          now={now}
          timeZone={timeZone}
          onTimeZoneChange={setTimeZone}
          onClose={() => setCalendarOpen(false)}
        />
      )}
    </header>
  );
}
