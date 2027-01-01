import { CalendarDays, Tag, X } from 'lucide-react';

export default function MobileConfirmModal({ task, onConfirm, onCancel }) {
  if (!task) return null;

  return (
    <div className="gf-modal-overlay">
      <div className="gf-modal-backdrop" onClick={onCancel} aria-hidden="true" />
      <div className="gf-modal" role="dialog" aria-modal="true" aria-label="Confirm task">
        <div className="gf-modal-head">
          <div>
            <span className="gf-modal-kicker">Confirm task</span>
            <h3>Add this task to your day?</h3>
            <p>
              Once added, the task name and category cannot be edited or deleted.
              You’ll still be able to update progress.
            </p>
          </div>
          <button type="button" className="gf-modal-close" onClick={onCancel} aria-label="Close">
            <X size={17} />
          </button>
        </div>

        <div className="gf-modal-detail">
          <div>
            <span className="gf-modal-label">Task</span>
            <strong>{task.name}</strong>
          </div>
          <div className="gf-modal-facts">
            <span><Tag size={14} /> {task.category}</span>
            <span><CalendarDays size={14} /> {task.dueDate || 'No due date'}</span>
          </div>
        </div>

        <div className="gf-modal-actions">
          <button type="button" className="gf-btn-ghost" onClick={onCancel}>Cancel</button>
          <button type="button" className="gf-btn-primary gf-btn-compact" onClick={onConfirm}>Add task</button>
        </div>
      </div>
    </div>
  );
}
