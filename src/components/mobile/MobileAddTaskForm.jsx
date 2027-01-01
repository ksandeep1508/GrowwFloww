import { ArrowRight, CalendarDays, ChevronDown, Plus } from 'lucide-react';
import { CATEGORIES } from '../../utils/progressUtils';
import { useTaskForm } from '../../hooks/useTaskForm';
import MobileConfirmModal from './MobileConfirmModal';

export default function MobileAddTaskForm({ onAddTask }) {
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
      <section className="gf-card">
        <div className="gf-card-head">
          <div>
            <h2 className="gf-heading-with-icon">
              <span className="gf-heading-icon"><Plus size={14} strokeWidth={2.5} /></span>
              Add New Task
            </h2>
            <p>Capture what you want to accomplish.</p>
          </div>
        </div>

        <form className="gf-form" onSubmit={handleSubmit}>
          <label className="gf-sr-only" htmlFor="gf-task-name">Task name</label>
          <input
            id="gf-task-name"
            className="gf-input"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter task name..."
            maxLength={80}
          />

          <div className="gf-form-row">
            <div className="gf-field">
              <label htmlFor="gf-task-category">Category</label>
              <div className="gf-select-wrap">
                <select
                  id="gf-task-category"
                  className="gf-select"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    if (error) setError('');
                  }}
                >
                  <option value="" disabled>Select Category</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={15} />
              </div>
            </div>

            <div className="gf-field">
              <label htmlFor="gf-task-due">Due date <span>(optional)</span></label>
              <div className="gf-input-wrap">
                <input
                  id="gf-task-due"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="gf-input gf-date-input"
                />
                <CalendarDays size={15} />
              </div>
            </div>
          </div>

          <button type="submit" className="gf-btn-primary">
            <span>Add Task</span>
            <ArrowRight size={16} strokeWidth={2.2} />
          </button>

          <p className={error ? 'gf-form-error' : 'gf-form-hint'}>
            {error || 'Tip: keep task names clear and actionable.'}
          </p>
        </form>
      </section>

      <MobileConfirmModal
        task={pendingTask}
        onConfirm={confirmAdd}
        onCancel={cancelPending}
      />
    </>
  );
}
