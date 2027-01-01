import { CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';

function Stat({ icon: Icon, iconBg, iconColor, label, value }) {
  return (
    <div className="flex items-center gap-4 bg-[#FAFAFF] border border-[#EFEFF6] rounded-xl p-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[#777792] font-medium uppercase tracking-wide">{label}</p>
        <p className="text-lg font-semibold text-[#171747] mt-0.5 tabular-nums">{value}</p>
      </div>
    </div>
  );
}

export default function SummaryCard({ completed, total, overall }) {
  let message = "Let's get started!";
  let emoji = '🚀';
  if (total > 0 && completed === total) {
    message = 'All done for today!';
    emoji = '🌟';
  } else if (overall >= 70) {
    message = 'Great Work!';
    emoji = '😊';
  } else if (overall >= 40) {
    message = 'Nice momentum!';
    emoji = '💪';
  } else if (total > 0) {
    message = 'A good start!';
    emoji = '✨';
  }

  return (
    <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div>
          <h3 className="text-[17px] font-semibold text-[#171747]">Today's Summary</h3>
          <p className="text-sm text-[#777792] mt-1">A quick snapshot of your progress.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Stat
          icon={CheckCircle2}
          iconBg="#EAF8F2"
          iconColor="#16A879"
          label="Tasks Done"
          value={`${completed} / ${total}`}
        />
        <Stat
          icon={TrendingUp}
          iconBg="#F0EDFF"
          iconColor="#5945E8"
          label="Overall Progress"
          value={`${overall}%`}
        />
        <div className="flex items-center gap-4 bg-[#FAFAFF] border border-[#EFEFF6] rounded-xl p-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#FFF6ED] text-[#FF923E]">
            <Sparkles size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#777792] font-medium uppercase tracking-wide">Keep it up</p>
            <p className="text-base font-semibold text-[#171747] mt-0.5">
              {message} <span className="ml-1">{emoji}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
