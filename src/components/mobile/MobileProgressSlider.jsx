export default function MobileProgressSlider({ value, onChange, color = '#5945E8' }) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <input
      type="range"
      min="0"
      max="100"
      value={safeValue}
      onChange={(e) => onChange(Number(e.target.value))}
      className="gf-slider"
      style={{ '--gf-value': `${safeValue}%`, '--gf-color': color }}
      aria-label="Task progress"
    />
  );
}
