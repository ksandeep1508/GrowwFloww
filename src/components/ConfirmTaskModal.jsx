import { CalendarDays, Tag, X } from 'lucide-react';

export default function ConfirmTaskModal({ task, onConfirm, onCancel }) {
  if (!task) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#171747]/25 backdrop-blur-[2px]"
        onClick={onCancel}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-md bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_20px_50px_rgba(23,23,71,0.18)] p-6"
        role="dialog"
        aria-modal="true"
        aria-label="Confirm task"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide uppercase text-[#5945E8]">
              Confirm task
            </p>
            <h3 className="text-lg font-semibold text-[#171747] mt-1">
              Add this task to your day?
            </h3>
            <p className="text-sm text-[#777792] mt-1.5 leading-relaxed">
              Once added, the task name and category cannot be edited or deleted. You’ll still be able to update progress.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="text-[#9A9AB0] hover:text-[#171747] p-1 -mr-1"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 bg-[#F7F7FF] border border-[#ECECF5] rounded-xl p-4 space-y-3">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-[#8A8AA0] font-semibold">Task</p>
            <p className="text-sm font-medium text-[#171747] mt-1 break-words">{task.name}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 text-[#5F5F7A]">
              <Tag size={14} className="text-[#777792]" />
              <span>{task.category}</span>
            </div>
            <div className="flex items-center gap-2 text-[#5F5F7A]">
              <CalendarDays size={14} className="text-[#777792]" />
              <span>{task.dueDate ? task.dueDate : 'No due date'}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#5F5F7A] hover:bg-[#F7F7FF] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#5945E8] text-white hover:bg-[#4E3DD4] transition-colors shadow-sm"
          >
            Add task
          </button>
        </div>
      </div>
    </div>
  );
}
