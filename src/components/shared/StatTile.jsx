const TONES = {
  purple: { bg: '#F0EDFF', color: '#5945E8' },
  green: { bg: '#EAF8F2', color: '#16A879' },
  orange: { bg: '#FFF6ED', color: '#FF923E' },
};

export default function StatTile({
  icon: Icon,
  label,
  value,
  tone = 'purple',
  variant = 'desktop',
  message = false,
}) {
  const colors = TONES[tone] || TONES.purple;

  if (variant === 'mobile') {
    return (
      <div className="gf-stat">
        <span className="gf-stat-icon" style={{ backgroundColor: colors.bg, color: colors.color }}>
          <Icon size={18} />
        </span>
        <div>
          <span className="gf-stat-label">{label}</span>
          <div className={message ? 'gf-stat-value gf-stat-value--message' : 'gf-stat-value'}>
            {value}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 bg-[#FAFAFF] border border-[#EFEFF6] rounded-xl p-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: colors.bg, color: colors.color }}
      >
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[#777792] font-medium uppercase tracking-wide">{label}</p>
        <p className="text-lg font-semibold text-[#171747] mt-0.5 tabular-nums">{value}</p>
      </div>
    </div>
  );
}
