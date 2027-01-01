import { Plus, ChevronDown, CalendarDays, ArrowRight } from 'lucide-react';
import ConfirmTaskModal from './ConfirmTaskModal';
import { CATEGORIES } from '../utils/progressUtils';
import { useTaskForm } from '../hooks/useTaskForm';

export default function AddTaskForm({ onAddTask }) {
  const {
    name,
    category,
    dueDate,
    error,
    pendingTask,
    setName,
    setCategory,
    setDueDate,
    setError,
    handleSubmit,
    confirmAdd,
    cancelPending,
  } = useTaskForm(onAddTask);

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6 h-full">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h3 className="text-[17px] font-semibold text-[#171747] flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center">
                <Plus size={14} strokeWidth={2.4} />
              </span>
              Add New Task
            </h3>
            <p className="text-sm text-[#777792] mt-1">Capture what you want to accomplish.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="task-name" className="sr-only">
              Task name
            </label>
            <input
              id="task-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter task name..."
              maxLength={80}
              className="w-full h-12 px-4 rounded-xl border border-[#DCDCE8] bg-white text-[#171747] placeholder:text-[#A0A0B5] text-sm outline-none focus:border-[#5945E8] focus:ring-4 focus:ring-[#5945E8]/8 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-3 items-end">
            <div>
              <label className="block text-xs font-medium text-[#5F5F7A] mb-1.5">
                Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full h-11 pl-3 pr-9 rounded-xl border border-[#DCDCE8] bg-white text-sm text-[#171747] outline-none appearance-none focus:border-[#5945E8] focus:ring-4 focus:ring-[#5945E8]/8 transition-all cursor-pointer"
                >
                  <option value="" disabled>
                    Select Category
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777792] pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#5F5F7A] mb-1.5">
                Due date <span className="text-[#A0A0B5] font-normal">(optional)</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full h-11 pl-3 pr-10 rounded-xl border border-[#DCDCE8] bg-white text-sm text-[#171747] outline-none focus:border-[#5945E8] focus:ring-4 focus:ring-[#5945E8]/8 transition-all min-w-0"
                />
                <CalendarDays
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777792] pointer-events-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="h-11 px-5 rounded-xl bg-[#5945E8] text-white text-sm font-semibold hover:bg-[#4E3DD4] active:bg-[#4637C3] transition-colors inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap"
            >
              <span>Add Task</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="min-h-[20px]">
            {error ? (
              <p className="text-xs text-[#D95454]">{error}</p>
            ) : (
              <p className="text-xs text-[#8A8AA0]">
                Tip: keep task names clear and actionable.
              </p>
            )}
          </div>
        </form>
      </div>

      <ConfirmTaskModal
        task={pendingTask}
        onConfirm={confirmAdd}
        onCancel={cancelPending}
      />
    </>
  );
}
