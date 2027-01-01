import { useMemo } from 'react';
import { ClipboardList } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { CATEGORY_COLORS, formatAddedTime, getTaskStatus } from '../utils/progressUtils';

function statusClass(status) {
  if (status === 'Completed') return 'text-[#16A879]';
  if (status === 'In Progress') return 'text-[#5945E8]';
  return 'text-[#8A8AA0]';
}

export default function HistoryPage({ variant = 'desktop' }) {
  const { tasks } = useApp();
  const ordered = useMemo(
    () => [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [tasks],
  );

  if (variant === 'mobile') {
    return (
      <div className="gf-view">
        <section className="gf-card">
          <div className="gf-card-head">
            <div>
              <h2>History</h2>
              <p>Everything you’ve added, newest first.</p>
            </div>
          </div>

          {ordered.length === 0 ? (
            <div className="gf-empty">
              <strong>No history yet</strong>
              <span>Tasks you add will show up here.</span>
            </div>
          ) : (
            <div className="gf-task-list">
              {ordered.map((task) => {
                const status = getTaskStatus(task.progress);
                return (
                  <article className="gf-task" key={task.id}>
                    <div className="gf-task-top">
                      <div className="gf-task-info">
                        <h3>{task.name}</h3>
                        <div className="gf-task-meta">
                          <span>{formatAddedTime(task.createdAt)}</span>
                          <span>{task.category}</span>
                        </div>
                      </div>
                      <span className={`gf-status gf-status--${status === 'Completed' ? 'completed' : status === 'In Progress' ? 'progress' : 'pending'}`}>
                        {task.progress}%
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-[17px] font-semibold text-[#171747]">
            History <span className="text-[#8A8AA0] font-medium">({ordered.length})</span>
          </h3>
          <p className="text-sm text-[#777792] mt-1">Everything you’ve added, newest first.</p>
        </div>
      </div>

      {ordered.length === 0 ? (
        <div className="border border-dashed border-[#DCDCE8] rounded-xl py-10 px-6 text-center bg-[#FBFBFF]">
          <div className="w-12 h-12 rounded-2xl bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center mx-auto mb-3">
            <ClipboardList size={22} />
          </div>
          <p className="text-sm font-medium text-[#171747]">No history yet</p>
          <p className="text-sm text-[#777792] mt-1">Tasks you add will show up here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {ordered.map((task) => {
            const status = getTaskStatus(task.progress);
            const color = CATEGORY_COLORS[task.category] || '#5945E8';
            return (
              <div
                key={task.id}
                className="rounded-xl border border-[#ECECF3] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <div className="min-w-0 sm:flex-1">
                  <p className="text-sm font-semibold text-[#171747] break-words">{task.name}</p>
                  <p className="text-xs text-[#777792] mt-1">
                    {formatAddedTime(task.createdAt)} • {task.category}
                  </p>
                </div>
                <div className="flex items-center gap-4 sm:w-[180px] sm:justify-end flex-shrink-0">
                  <span className="text-sm font-semibold text-[#171747] tabular-nums">{task.progress}%</span>
                  <span className={`inline-flex items-center text-xs font-medium ${statusClass(status)}`}>
                    {status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
