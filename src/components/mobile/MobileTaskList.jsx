import { ClipboardList } from 'lucide-react';
import MobileTaskCard from './MobileTaskCard';

export default function MobileTaskList({ tasks, onProgressChange }) {
  return (
    <section className="gf-card">
      <div className="gf-card-head">
        <div>
          <h2>Your Tasks <span className="gf-count">({tasks.length})</span></h2>
          <p>Update progress as you move through your day.</p>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="gf-empty">
          <span className="gf-empty-icon"><ClipboardList size={22} /></span>
          <strong>No tasks yet</strong>
          <span>Add your first task to start tracking your progress.</span>
        </div>
      ) : (
        <div className="gf-task-list">
          {tasks.map((task) => (
            <MobileTaskCard key={task.id} task={task} onProgressChange={onProgressChange} />
          ))}
        </div>
      )}
    </section>
  );
}
