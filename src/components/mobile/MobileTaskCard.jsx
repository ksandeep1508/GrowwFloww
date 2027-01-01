import { BookOpen, Briefcase, CheckCircle2, Clock, User } from 'lucide-react';
import MobileProgressSlider from './MobileProgressSlider';
import { CATEGORY_COLORS, formatAddedTime, getTaskStatus } from '../../utils/progressUtils';

const CATEGORY_ICONS = {
  Study: BookOpen,
  Work: Briefcase,
  Personal: User,
};

function StatusBadge({ status }) {
  if (status === 'Completed') {
    return (
      <span className="gf-status gf-status--completed">
        <CheckCircle2 size={13} /> Completed
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="gf-status gf-status--progress">
        <span className="gf-status-dot" /> In Progress
      </span>
    );
  }
  return (
    <span className="gf-status gf-status--pending">
      <span className="gf-status-dot" /> Pending
    </span>
  );
}

export default function MobileTaskCard({ task, onProgressChange }) {
  const color = CATEGORY_COLORS[task.category] || '#5945E8';
  const Icon = CATEGORY_ICONS[task.category] || BookOpen;
  const status = getTaskStatus(task.progress);
  const isCompleted = status === 'Completed';

  return (
    <article className={isCompleted ? 'gf-task is-completed' : 'gf-task'}>
      <div className="gf-task-top">
        <span
          className="gf-task-icon"
          style={{ backgroundColor: `${color}18`, color }}
        >
          <Icon size={18} strokeWidth={2} />
        </span>

        <div className="gf-task-info">
          <h3>
            {task.name}
            {isCompleted && <span className="gf-task-emoji" aria-hidden="true">🎉</span>}
          </h3>
          <div className="gf-task-meta">
            <span><Clock size={12} /> {formatAddedTime(task.createdAt)}</span>
            {task.dueDate && <span>Due {task.dueDate}</span>}
          </div>
        </div>

        <StatusBadge status={status} />
      </div>

      <div className="gf-task-progress">
        <div className="gf-progress-label">
          <span>Progress</span>
          <strong>{task.progress}%</strong>
        </div>
        <MobileProgressSlider
          value={task.progress}
          onChange={(value) => onProgressChange(task.id, value)}
          color={isCompleted ? '#16A879' : color}
        />
      </div>
    </article>
  );
}
