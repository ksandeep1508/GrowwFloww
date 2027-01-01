import CircularProgress from './CircularProgress';
import { CATEGORY_COLORS } from '../utils/progressUtils';

function LegendItem({ label, value, color }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm text-[#5F5F7A]">{label}</span>
      </div>
      <span className="text-sm font-semibold text-[#171747] tabular-nums">{value}%</span>
    </div>
  );
}

export default function ProgressCard({ overall, study, work, personal }) {
  return (
    <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6 h-full">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-[17px] font-semibold text-[#171747]">Today's Progress</h3>
          <p className="text-sm text-[#777792] mt-1">Track how your day is shaping up.</p>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F7F7FF] border border-[#ECECF5] text-[11px] font-medium text-[#777792]">
          Live
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="flex-shrink-0">
          <CircularProgress
            overall={overall}
            study={study}
            work={work}
            personal={personal}
          />
        </div>

        <div className="w-full sm:flex-1 space-y-4">
          <div className="space-y-3">
            <LegendItem label="Study" value={study} color={CATEGORY_COLORS.Study} />
            <LegendItem label="Work" value={work} color={CATEGORY_COLORS.Work} />
            <LegendItem label="Personal" value={personal} color={CATEGORY_COLORS.Personal} />
          </div>

          <div className="pt-4 border-t border-[#F0F0F6]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#777792]">Overall completion</span>
              <span className="font-semibold text-[#5945E8]">{overall}%</span>
            </div>
            <div className="mt-2 h-2 bg-[#F0F0F6] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-[#5945E8] transition-all duration-500"
                style={{ width: `${overall}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
