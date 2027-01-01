import { CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';

function Stat({ icon: Icon, iconBg, iconColor, label, value, message = false }) {
  return (
    <div className="gf-stat">
      <span className="gf-stat-icon" style={{ backgroundColor: iconBg, color: iconColor }}>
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

export default function MobileSummaryCard({ completed, total, overall }) {
  let message = "Let's get started!";
  let emoji = '🚀';
  if (total > 0 && completed === total) {
    message = 'All done for today!';
    emoji = '🌟';
  } else if (overall >= 70) {
    message = 'Great Work!';
    emoji = '😊';
  } else if (overall >= 40) {
    message = 'Nice momentum!';
    emoji = '💪';
  } else if (total > 0) {
    message = 'A good start!';
    emoji = '✨';
  }

  return (
    <section className="gf-card">
      <div className="gf-card-head">
        <div>
          <h2>Today's Summary</h2>
          <p>A quick snapshot of your progress.</p>
        </div>
      </div>

      <div className="gf-summary-grid">
        <Stat
          icon={CheckCircle2}
          iconBg="rgba(22,168,121,.14)"
          iconColor="#16A879"
          label="Tasks Done"
          value={`${completed} / ${total}`}
        />
        <Stat
          icon={TrendingUp}
          iconBg="rgba(89,69,232,.14)"
          iconColor="var(--gf-primary)"
          label="Overall Progress"
          value={`${overall}%`}
        />
        <Stat
          icon={Sparkles}
          iconBg="rgba(255,146,62,.16)"
          iconColor="#FF923E"
          label="Keep it up"
          value={<>{message} <span className="gf-stat-emoji">{emoji}</span></>}
          message
        />
      </div>
    </section>
  );
}
