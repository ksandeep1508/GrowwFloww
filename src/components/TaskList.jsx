import { ClipboardList } from 'lucide-react';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, onProgressChange }) {
  return (
    <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-[17px] font-semibold text-[#171747]">
            Your Tasks <span className="text-[#8A8AA0] font-medium">({tasks.length})</span>
          </h3>
          <p className="text-sm text-[#777792] mt-1">Update progress as you move through your day.</p>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="border border-dashed border-[#DCDCE8] rounded-xl py-10 px-6 text-center bg-[#FBFBFF]">
          <div className="w-12 h-12 rounded-2xl bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center mx-auto mb-3">
            <ClipboardList size={22} />
          </div>
          <p className="text-sm font-medium text-[#171747]">No tasks yet</p>
          <p className="text-sm text-[#777792] mt-1">Add your first task to start tracking your progress.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onProgressChange={onProgressChange} />
          ))}
        </div>
      )}
    </div>
  );
}
