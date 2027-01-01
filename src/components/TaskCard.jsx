import { BookOpen, Briefcase, User, CheckCircle2, Clock } from 'lucide-react';
import ProgressSlider from './ProgressSlider';
import { CATEGORY_COLORS, formatAddedTime, getTaskStatus } from '../utils/progressUtils';

const CATEGORY_ICONS = {
  Study: BookOpen,
  Work: Briefcase,
  Personal: User,
};

function StatusBadge({ status }) {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A879]">
        <CheckCircle2 size={14} />
        Completed
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5945E8]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#5945E8]" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A8AA0]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#CFCFDC]" />
      Pending
    </span>
  );
}

export default function TaskCard({ task, onProgressChange }) {
  const color = CATEGORY_COLORS[task.category] || '#5945E8';
  const Icon = CATEGORY_ICONS[task.category] || BookOpen;
  const status = getTaskStatus(task.progress);
  const isCompleted = status === 'Completed';

  return (
    <div
      className={[
        'rounded-xl border p-4 sm:p-5 transition-colors',
        isCompleted
          ? 'bg-[#F3FBF8] border-[#CFEADF]'
          : 'bg-white border-[#ECECF3] hover:border-[#DCDCF0]',
      ].join(' ')}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Left: icon + details */}
        <div className="flex items-start gap-3 lg:w-[34%] min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${color}14`, color }}
          >
            <Icon size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-[#171747] truncate">
                {task.name}
              </h4>
              {isCompleted && <span className="text-sm leading-none" aria-hidden="true">🎉</span>}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#777792]">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} />
                {formatAddedTime(task.createdAt)}
              </span>
              {task.dueDate && (
                <span className="text-[#8A8AA0]">Due {task.dueDate}</span>
              )}
            </div>
          </div>
        </div>

        {/* Middle: slider */}
        <div className="lg:flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium uppercase tracking-wide text-[#8A8AA0]">
              Progress
            </span>
            <span className="text-xs font-semibold text-[#171747] tabular-nums">
              {task.progress}%
            </span>
          </div>
          <ProgressSlider
            value={task.progress}
            onChange={(value) => onProgressChange(task.id, value)}
            color={isCompleted ? '#16A879' : color}
          />
        </div>

        {/* Right: percent + status */}
        <div className="flex items-center justify-between lg:justify-end gap-6 lg:w-[180px] flex-shrink-0">
          <div className="text-left lg:text-right">
            <p className="text-lg font-semibold text-[#171747] tabular-nums leading-none">
              {task.progress}%
            </p>
            <p className="text-[11px] text-[#8A8AA0] mt-1">Complete</p>
          </div>
          <div className="min-w-[96px] flex justify-end">
            <StatusBadge status={status} />
          </div>
        </div>
      </div>
    </div>
  );
}
