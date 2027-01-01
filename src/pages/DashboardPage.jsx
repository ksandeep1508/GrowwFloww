import { useApp } from '../hooks/useApp';
import ProgressCard from '../components/ProgressCard';
import AddTaskForm from '../components/AddTaskForm';
import TaskList from '../components/TaskList';
import SummaryCard from '../components/SummaryCard';
import MobileProgressCard from '../components/mobile/MobileProgressCard';
import MobileAddTaskForm from '../components/mobile/MobileAddTaskForm';
import MobileTaskList from '../components/mobile/MobileTaskList';
import MobileSummaryCard from '../components/mobile/MobileSummaryCard';

/**
 * One page, two presentations. All data and handlers come from AppContext.
 */
export default function DashboardPage({ variant = 'desktop' }) {
  const { tasks, stats, addTask, updateProgress } = useApp();

  if (variant === 'mobile') {
    return (
      <div className="gf-stack">
        <div className="gf-stack gf-stack--split">
          <MobileProgressCard
            overall={stats.overall}
            study={stats.study}
            work={stats.work}
            personal={stats.personal}
          />
          <MobileAddTaskForm onAddTask={addTask} />
        </div>

        <MobileTaskList tasks={tasks} onProgressChange={updateProgress} />

        <MobileSummaryCard
          completed={stats.completed}
          total={stats.total}
          overall={stats.overall}
        />
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ProgressCard
          overall={stats.overall}
          study={stats.study}
          work={stats.work}
          personal={stats.personal}
        />
        <AddTaskForm onAddTask={addTask} />
      </div>

      <div className="mt-6">
        <TaskList tasks={tasks} onProgressChange={updateProgress} />
      </div>

      <div className="mt-6 pb-4">
        <SummaryCard
          completed={stats.completed}
          total={stats.total}
          overall={stats.overall}
        />
      </div>
    </>
  );
}
