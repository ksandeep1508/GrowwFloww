export default function BarRow({ label, value, color, variant = 'desktop' }) {
  if (variant === 'mobile') {
    return (
      <div className="gf-analytics-row">
        <div className="gf-overall-row">
          <span className="gf-legend-label">
            <span className="gf-legend-dot" style={{ backgroundColor: color }} />
            {label}
          </span>
          <strong>{value}%</strong>
        </div>
        <div className="gf-bar">
          <div className="gf-bar-fill" style={{ width: `${value}%`, background: color }} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2.5 text-[#5F5F7A]">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
          {label}
        </span>
        <span className="text-sm font-semibold text-[#171747] tabular-nums">{value}%</span>
      </div>
      <div className="mt-2 h-2 bg-[#F0F0F6] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}
