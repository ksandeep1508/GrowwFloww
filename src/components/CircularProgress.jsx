import { useId } from 'react';

function Ring({ radius, stroke, progress, color, track = '#EEF0F6' }) {
  const normalized = Math.max(0, Math.min(100, progress));
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (normalized / 100) * circumference;

  return (
    <g>
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke={track}
        strokeWidth={stroke}
      />
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 100 100)"
        style={{ transition: 'stroke-dashoffset 0.45s ease' }}
      />
    </g>
  );
}

export default function CircularProgress({
  overall = 0,
  study = 0,
  work = 0,
  personal = 0,
}) {
  const gradId = useId();

  return (
    <div className="relative w-[220px] h-[220px] sm:w-[240px] sm:h-[240px] mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0EDFF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Outer ring: Study */}
        <Ring radius={84} stroke={12} progress={study} color="#3478F6" />
        {/* Middle ring: Work */}
        <Ring radius={66} stroke={12} progress={work} color="#FF923E" />
        {/* Inner ring: Personal */}
        <Ring radius={48} stroke={12} progress={personal} color="#20BDBB" />

        {/* Center */}
        <circle cx="100" cy="100" r="34" fill={`url(#${gradId})`} />
        <circle cx="100" cy="100" r="34" fill="none" stroke="#ECEAF8" strokeWidth="1" />
        <text
          x="100"
          y="96"
          textAnchor="middle"
          className="fill-[#171747]"
          style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'inherit' }}
        >
          {overall}%
        </text>
        <text
          x="100"
          y="113"
          textAnchor="middle"
          className="fill-[#777792]"
          style={{ fontSize: '9px', fontWeight: 600, fontFamily: 'inherit', letterSpacing: '0.04em' }}
        >
          OVERALL
        </text>
      </svg>
    </div>
  );
}
