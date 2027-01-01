import { CheckCircle2, Clock3, ListTodo, TrendingUp } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { CATEGORY_COLORS } from '../utils/progressUtils';
import BarRow from '../components/shared/BarRow';
import StatTile from '../components/shared/StatTile';

const CATEGORY_ROWS = [
  { key: 'Study', valueKey: 'study', color: CATEGORY_COLORS.Study },
  { key: 'Work', valueKey: 'work', color: CATEGORY_COLORS.Work },
  { key: 'Personal', valueKey: 'personal', color: CATEGORY_COLORS.Personal },
];

export default function AnalyticsPage({ variant = 'desktop' }) {
  const { stats } = useApp();
  const isMobile = variant === 'mobile';

  const tiles = [
    { icon: ListTodo, label: 'Total tasks', value: stats.total, tone: 'purple' },
    { icon: Clock3, label: 'In progress', value: stats.active, tone: 'orange' },
    { icon: CheckCircle2, label: 'Completed', value: stats.completed, tone: 'green' },
  ];

  if (isMobile) {
    return (
      <div className="gf-view">
        <section className="gf-card">
          <div className="gf-card-head">
            <div>
              <h2>Analytics</h2>
              <p>A closer look at where your effort is going.</p>
            </div>
          </div>
          <div className="gf-big-stat">
            <span className="gf-big-stat-label">Overall completion</span>
            <strong className="gf-big-stat-value">{stats.overall}%</strong>
            <div className="gf-bar">
              <div
                className="gf-bar-fill"
                style={{ width: `${stats.overall}%`, background: 'var(--gf-primary)' }}
              />
            </div>
          </div>
        </section>

        <section className="gf-card">
          <div className="gf-card-head">
            <div>
              <h2>Category breakdown</h2>
              <p>Average progress in each category.</p>
            </div>
          </div>
          <div className="gf-analytics-rows">
            {CATEGORY_ROWS.map((row) => (
              <BarRow
                key={row.key}
                label={row.key}
                value={stats[row.valueKey]}
                color={row.color}
                variant="mobile"
              />
            ))}
          </div>
        </section>

        <section className="gf-card">
          <div className="gf-card-head">
            <div>
              <h2>At a glance</h2>
              <p>Current state of your task list.</p>
            </div>
          </div>
          <div className="gf-summary-grid">
            {tiles.map((tile) => <StatTile key={tile.label} {...tile} variant="mobile" />)}
          </div>
        </section>
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6 h-full">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h3 className="text-[17px] font-semibold text-[#171747] flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#F0EDFF] text-[#5945E8] flex items-center justify-center">
                  <TrendingUp size={14} strokeWidth={2.4} />
                </span>
                Analytics
              </h3>
              <p className="text-sm text-[#777792] mt-1">A closer look at where your effort is going.</p>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#8A8AA0]">Overall completion</p>
              <p className="text-[34px] font-bold text-[#5945E8] leading-tight tabular-nums mt-1">
                {stats.overall}%
              </p>
            </div>
            <span className="text-sm text-[#777792] tabular-nums">
              {stats.completed} / {stats.total} done
            </span>
          </div>
          <div className="mt-3 h-2 bg-[#F0F0F6] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[#5945E8] transition-all duration-500"
              style={{ width: `${stats.overall}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAF2] shadow-[0_1px_2px_rgba(23,23,71,0.04)] p-6 h-full">
          <h3 className="text-[17px] font-semibold text-[#171747]">Category breakdown</h3>
          <p className="text-sm text-[#777792] mt-1">Average progress in each category.</p>
          <div className="mt-5 space-y-4">
            {CATEGORY_ROWS.map((row) => (
              <BarRow
                key={row.key}
                label={row.key}
                value={stats[row.valueKey]}
                color={row.color}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiles.map((tile) => <StatTile key={tile.label} {...tile} />)}
      </div>
    </>
  );
}
