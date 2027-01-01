import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Clock, Globe } from 'lucide-react';

const TIMEZONE_OPTIONS = [
  { label: 'Local time', value: 'local' },
  { label: 'India (IST)', value: 'Asia/Kolkata' },
  { label: 'UTC', value: 'UTC' },
  { label: 'United States (New York)', value: 'America/New_York' },
  { label: 'United States (Los Angeles)', value: 'America/Los_Angeles' },
  { label: 'United Kingdom (London)', value: 'Europe/London' },
  { label: 'Europe (Berlin)', value: 'Europe/Berlin' },
  { label: 'UAE (Dubai)', value: 'Asia/Dubai' },
  { label: 'Singapore', value: 'Asia/Singapore' },
  { label: 'Japan (Tokyo)', value: 'Asia/Tokyo' },
  { label: 'Australia (Sydney)', value: 'Australia/Sydney' },
  { label: 'Canada (Toronto)', value: 'America/Toronto' },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function getDatePartsInZone(date, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
  });
  const parts = formatter.formatToParts(date);
  const map = {};
  for (const p of parts) map[p.type] = p.value;
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    weekday: map.weekday,
  };
}

function formatTimeInZone(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

function formatDateInZone(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatHeaderLabel(date, timeZone) {
  const parts = getDatePartsInZone(date, timeZone);
  const monthShort = new Intl.DateTimeFormat('en-US', { timeZone, month: 'short' }).format(date);
  return `${parts.day} ${monthShort} ${parts.year}`;
}

export default function HeaderCalendar() {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [timeZone, setTimeZone] = useState(() => {
    try {
      return localStorage.getItem('growwfloww.timezone') || 'local';
    } catch {
      return 'local';
    }
  });
  const rootRef = useRef(null);

  const resolvedZone = timeZone === 'local' ? Intl.DateTimeFormat().resolvedOptions().timeZone : timeZone;

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('growwfloww.timezone', timeZone);
    } catch {
      // ignore
    }
  }, [timeZone]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const todayParts = useMemo(() => getDatePartsInZone(now, resolvedZone), [now, resolvedZone]);
  const [viewYear, setViewYear] = useState(todayParts.year);
  const [viewMonth, setViewMonth] = useState(todayParts.month - 1);

  // When opening, snap view to selected timezone's current month.
  useEffect(() => {
    if (open) {
      setViewYear(todayParts.year);
      setViewMonth(todayParts.month - 1);
    }
  }, [open, todayParts.year, todayParts.month]);

  const headerLabel = formatHeaderLabel(now, resolvedZone);
  const timeLabel = formatTimeInZone(now, resolvedZone);
  const fullDateLabel = formatDateInZone(now, resolvedZone);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const goPrevMonth = () => {
    setViewMonth((m) => {
      if (m === 0) {
        setViewYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  };

  const goNextMonth = () => {
    setViewMonth((m) => {
      if (m === 11) {
        setViewYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  };

  const goToToday = () => {
    setViewYear(todayParts.year);
    setViewMonth(todayParts.month - 1);
  };

  const selectedTzLabel =
    TIMEZONE_OPTIONS.find((o) => o.value === timeZone)?.label ||
    (timeZone === 'local' ? 'Local time' : timeZone);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 text-sm text-[#777792] font-medium hover:text-[#5945E8] transition-colors rounded-lg px-1 -mx-1 py-1"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open calendar and time"
        title="View calendar and time"
      >
        <span>{headerLabel}</span>
        <span className="text-[#D7D7E2]">•</span>
        <span className="text-[#5945E8]">Today</span>
        <ChevronDown
          size={15}
          className={`text-[#8A8AA0] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-3 w-[min(92vw,720px)] bg-white border border-[#EAEAF2] rounded-2xl shadow-[0_16px_40px_rgba(23,23,71,0.12)] p-4 sm:p-5 z-50">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-4 border-b border-[#F0F0F6]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8A8AA0] flex items-center gap-1.5">
                <Clock size={12} />
                Current time
              </p>
              <p className="text-2xl sm:text-[28px] font-bold text-[#171747] mt-1 tabular-nums tracking-tight">
                {timeLabel}
              </p>
              <p className="text-sm text-[#777792] mt-1">{fullDateLabel}</p>
            </div>

            <div className="w-full lg:w-[280px]">
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#8A8AA0] mb-1.5 flex items-center gap-1.5">
                <Globe size={12} />
                Country / timezone
              </label>
              <div className="relative">
                <select
                  value={timeZone}
                  onChange={(e) => setTimeZone(e.target.value)}
                  className="w-full h-10 pl-3 pr-9 rounded-xl border border-[#DCDCE8] bg-[#FAFAFF] text-sm text-[#171747] outline-none appearance-none focus:border-[#5945E8] focus:ring-4 focus:ring-[#5945E8]/8 cursor-pointer"
                >
                  {TIMEZONE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                      {opt.value === 'local' ? ` (${Intl.DateTimeFormat().resolvedOptions().timeZone})` : ''}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777792] pointer-events-none" />
              </div>
              <p className="text-[11px] text-[#8A8AA0] mt-2 truncate" title={resolvedZone}>
                Showing time for: <span className="text-[#5F5F7A]">{selectedTzLabel === 'Local time' ? `Local (${resolvedZone})` : selectedTzLabel}</span>
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-5">
            {/* Month calendar */}
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <h4 className="text-sm font-semibold text-[#171747]">
                    {MONTHS[viewMonth]} {viewYear}
                  </h4>
                  <p className="text-[11px] text-[#8A8AA0] mt-0.5">Days of the week at a glance</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={goPrevMonth}
                    className="w-8 h-8 rounded-lg border border-[#EAEAF2] bg-white text-[#777792] hover:text-[#5945E8] hover:border-[#DCD7FF] flex items-center justify-center"
                    aria-label="Previous month"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={goToToday}
                    className="px-2.5 h-8 rounded-lg text-xs font-medium text-[#5945E8] hover:bg-[#F0EDFF] transition-colors"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={goNextMonth}
                    className="w-8 h-8 rounded-lg border border-[#EAEAF2] bg-white text-[#777792] hover:text-[#5945E8] hover:border-[#DCD7FF] flex items-center justify-center"
                    aria-label="Next month"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-1">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="h-8 flex items-center justify-center text-[11px] font-semibold text-[#8A8AA0] uppercase tracking-wide"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {cells.map((day, idx) => {
                  const isToday =
                    day === todayParts.day &&
                    viewMonth === todayParts.month - 1 &&
                    viewYear === todayParts.year;
                  return (
                    <div
                      key={`${viewYear}-${viewMonth}-${idx}`}
                      className={[
                        'h-9 sm:h-10 flex items-center justify-center rounded-lg text-sm',
                        day ? 'text-[#171747]' : '',
                        isToday
                          ? 'bg-[#5945E8] text-white font-semibold shadow-sm'
                          : day
                            ? 'hover:bg-[#F7F7FF]'
                            : '',
                      ].join(' ')}
                    >
                      {day || ''}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Year month jump */}
            <div className="min-w-0 lg:border-l lg:border-[#F0F0F6] lg:pl-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <h4 className="text-sm font-semibold text-[#171747]">{viewYear} calendar</h4>
                  <p className="text-[11px] text-[#8A8AA0] mt-0.5">Jump to any month</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setViewYear((y) => y - 1)}
                    className="w-8 h-8 rounded-lg border border-[#EAEAF2] bg-white text-[#777792] hover:text-[#5945E8] hover:border-[#DCD7FF] flex items-center justify-center"
                    aria-label="Previous year"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewYear((y) => y + 1)}
                    className="w-8 h-8 rounded-lg border border-[#EAEAF2] bg-white text-[#777792] hover:text-[#5945E8] hover:border-[#DCD7FF] flex items-center justify-center"
                    aria-label="Next year"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {MONTHS.map((month, idx) => {
                  const isCurrentMonth = idx === todayParts.month - 1 && viewYear === todayParts.year;
                  const isSelected = idx === viewMonth;
                  return (
                    <button
                      key={month}
                      type="button"
                      onClick={() => setViewMonth(idx)}
                      className={[
                        'px-2 py-2.5 rounded-xl text-xs font-medium border transition-colors text-left',
                        isSelected
                          ? 'bg-[#F0EDFF] border-[#DCD7FF] text-[#5945E8]'
                          : 'bg-[#FAFAFF] border-[#EFEFF6] text-[#5F5F7A] hover:border-[#DCD7FF] hover:text-[#5945E8]',
                        isCurrentMonth && !isSelected ? 'ring-1 ring-[#5945E8]/20' : '',
                      ].join(' ')}
                    >
                      <span className="block truncate">{month.slice(0, 3)}</span>
                      {isCurrentMonth && (
                        <span className="block text-[10px] text-[#8A8AA0] mt-0.5">Current</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#8A8AA0] mt-4 leading-relaxed">
                Tip: pick a timezone to see the standard time for that country.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
