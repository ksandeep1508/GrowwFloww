export default function ProgressSlider({ value, onChange, color = '#5945E8', disabled = false }) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const track = `linear-gradient(90deg, ${color} 0%, ${color} ${safeValue}%, var(--gf-slider-track, #E9EAF1) ${safeValue}%, var(--gf-slider-track, #E9EAF1) 100%)`;

  return (
    <input
      type="range"
      min="0"
      max="100"
      value={safeValue}
      onChange={(e) => onChange(Number(e.target.value))}
      disabled={disabled}
      className="task-slider"
      style={{ background: track }}
      aria-label="Task progress"
    />
  );
}
