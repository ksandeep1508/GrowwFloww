import { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Clock, Globe, X } from 'lucide-react';

const TIMEZONE_OPTIONS = [
  { label: 'Local time', value: 'local' },
  { label: 'India (IST)', value: 'Asia/Kolkata' },
  { label: 'UTC', value: 'UTC' },
  { label: 'New York', value: 'America/New_York' },
  { label: 'London', value: 'Europe/London' },
  { label: 'Dubai', value: 'Asia/Dubai' },
  { label: 'Tokyo', value: 'Asia/Tokyo' },
];

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getDateParts(date, zone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);
  const map = {};
  for (const part of parts) map[part.type] = part.value;
  return { year: Number(map.year), month: Number(map.month), day: Number(map.day) };
}

export default function MobileCalendar({ now, timeZone, onTimeZoneChange, onClose }) {
  const zone = useMemo(
    () => (timeZone === 'local' ? Intl.DateTimeFormat().resolvedOptions().timeZone : timeZone),
    [timeZone],
  );

  const todayParts = useMemo(() => getDateParts(now, zone), [now, zone]);
  const [viewYear, setViewYear] = useState(todayParts.year);
  const [viewMonth, setViewMonth] = useState(todayParts.month - 1);

  const handleTimeZoneChange = (nextZone) => {
    const resolved = nextZone === 'local'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : nextZone;
    const parts = getDateParts(now, resolved);
    setViewYear(parts.year);
    setViewMonth(parts.month - 1);
    onTimeZoneChange(nextZone);
  };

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

  const fullDateLabel = useMemo(
    () => new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now),
    [now, zone],
  );

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const cells = [];
  for (let i = 0; i < firstDay; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToToday = () => {
    setViewYear(todayParts.year);
    setViewMonth(todayParts.month - 1);
  };

  return (
    <div className="gf-cal-popover" role="dialog" aria-label="Calendar and clock">
      <div className="gf-cal-head">
        <div className="min-w-0">
          <span className="gf-cal-kicker"><Clock size={12} /> Current time</span>
          <strong className="gf-cal-time">{timeLabel}</strong>
          <span className="gf-cal-date">{fullDateLabel}</span>
        </div>
        <button type="button" className="gf-cal-close" onClick={onClose} aria-label="Close calendar">
          <X size={16} />
        </button>
      </div>

      <label className="gf-cal-label" htmlFor="gf-timezone"><Globe size={12} /> Country / timezone</label>
      <div className="gf-select-wrap">
        <select
          id="gf-timezone"
          className="gf-select"
          value={timeZone}
          onChange={(e) => handleTimeZoneChange(e.target.value)}
        >
          {TIMEZONE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <ChevronDown size={15} />
      </div>
      <p className="gf-cal-zone">Showing time for: <strong>{zone}</strong></p>

      <div className="gf-cal-month-head">
        <strong>{MONTHS[viewMonth]} {viewYear}</strong>
        <div className="gf-cal-nav">
          <button type="button" onClick={goPrevMonth} aria-label="Previous month"><ChevronLeft size={15} /></button>
          <button type="button" className="gf-cal-today" onClick={goToToday}>Today</button>
          <button type="button" onClick={goNextMonth} aria-label="Next month"><ChevronRight size={15} /></button>
        </div>
      </div>

      <div className="gf-cal-grid gf-cal-weekdays">
        {WEEKDAYS.map((day, i) => <span key={`${day}-${i}`}>{day}</span>)}
      </div>
      <div className="gf-cal-grid">
        {cells.map((day, i) => {
          const isToday =
            day === todayParts.day &&
            viewMonth === todayParts.month - 1 &&
            viewYear === todayParts.year;
          return (
            <span
              key={`${viewYear}-${viewMonth}-${i}`}
              className={isToday ? 'gf-cal-day is-today' : day ? 'gf-cal-day' : 'gf-cal-day is-empty'}
            >
              {day || ''}
            </span>
          );
        })}
      </div>
    </div>
  );
}
