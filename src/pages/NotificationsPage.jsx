import { CheckCircle2, Clock3, ListTodo } from 'lucide-react';
import { useApp } from '../hooks/useApp';

const TONE_ICONS = {
  orange: Clock3,
  purple: ListTodo,
  green: CheckCircle2,
};

const TONE_STYLES = {
  orange: { bg: '#FFF6ED', color: '#FF923E' },
  purple: { bg: '#F0EDFF', color: '#5945E8' },
  green: { bg: '#EAF8F2', color: '#16A879' },
};

function NotificationRow({ item, variant }) {
  const Icon = TONE_ICONS[item.tone] || ListTodo;
  const style = TONE_STYLES[item.tone] || TONE_STYLES.purple;

  if (variant === 'mobile') {
    return (
      <article className="gf-task">
        <div className="gf-task-top">
          <span className="gf-task-icon" style={{ backgroundColor: style.bg, color: style.color }}>
            <Icon size={18} />
          </span>
          <div className="gf-task-info">
            <h3>{item.title}</h3>
            <div className="gf-task-meta"><span>{item.body}</span></div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="rounded-xl border border-[#ECECF3] bg-white p-4 flex items-start gap-3">
      <span
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: style.bg, color: style.color }}
      >
        <Icon size={18} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#171747]">{item.title}</p>
        <p className="text-xs text-[#777792] mt-1 leading-relaxed">{item.body}</p>
      </div>
    </div>
  );
}

export default function NotificationsPage({ variant = 'desktop' }) {
  const { notifications } = useApp();

  if (variant === 'mobile') {
    return (
      <div className="gf-view">
        <section className="gf-card">
          <div className="gf-card-head">
            <div>
              <h2>Notifications</h2>
              <p>Updates based on your current tasks.</p>
            </div>
          </div>
          <div className="gf-task-list">
            {notifications.map((item) => (
              <NotificationRow key={item.id} item={item} variant="mobile" />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6">
      <div className="mb-5">
        <h3 className="text-[17px] font-semibold text-[#171747]">Notifications</h3>
        <p className="text-sm text-[#777792] mt-1">Updates based on your current tasks.</p>
      </div>
      <div className="space-y-3">
        {notifications.map((item) => <NotificationRow key={item.id} item={item} />)}
      </div>
    </div>
  );
}
