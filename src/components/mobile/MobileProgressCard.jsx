import { CATEGORY_COLORS } from '../../utils/progressUtils';

function Ring({ radius, stroke, progress, color }) {
  const normalized = Math.max(0, Math.min(100, progress));
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (normalized / 100) * circumference;

  return (
    <g>
      <circle cx="100" cy="100" r={radius} fill="none" strokeWidth={stroke} style={{ stroke: 'var(--gf-track)' }} />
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

function LegendItem({ label, value, color }) {
  return (
    <div className="gf-legend-row">
      <span className="gf-legend-label">
        <span className="gf-legend-dot" style={{ backgroundColor: color }} />
        {label}
      </span>
      <span className="gf-legend-value">{value}%</span>
    </div>
  );
}

export default function MobileProgressCard({ overall, study, work, personal }) {
  return (
    <section className="gf-card">
      <div className="gf-card-head">
        <div>
          <h2>Today's Progress</h2>
          <p>Track how your day is shaping up.</p>
        </div>
        <span className="gf-live-pill"><span className="gf-live-dot" /> Live</span>
      </div>

      <div className="gf-progress-body">
        <div className="gf-ring-wrap">
          <svg viewBox="0 0 200 200" className="gf-ring-svg" role="img" aria-label={`${overall}% overall progress`}>
            <Ring radius={84} stroke={12} progress={study} color={CATEGORY_COLORS.Study} />
            <Ring radius={66} stroke={12} progress={work} color={CATEGORY_COLORS.Work} />
            <Ring radius={48} stroke={12} progress={personal} color={CATEGORY_COLORS.Personal} />
            <circle
              cx="100"
              cy="100"
              r="34"
              strokeWidth="1"
              style={{ fill: 'var(--gf-surface-strong)', stroke: 'var(--gf-line)' }}
            />
            <text x="100" y="97" textAnchor="middle" className="gf-ring-value-text">{overall}%</text>
            <text x="100" y="114" textAnchor="middle" className="gf-ring-label-text">OVERALL</text>
          </svg>
        </div>

        <div className="gf-legend">
          <LegendItem label="Study" value={study} color={CATEGORY_COLORS.Study} />
          <LegendItem label="Work" value={work} color={CATEGORY_COLORS.Work} />
          <LegendItem label="Personal" value={personal} color={CATEGORY_COLORS.Personal} />

          <div className="gf-overall">
            <div className="gf-overall-row">
              <span>Overall completion</span>
              <strong>{overall}%</strong>
            </div>
            <div className="gf-bar">
              <div className="gf-bar-fill" style={{ width: `${overall}%`, background: 'var(--gf-primary)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
