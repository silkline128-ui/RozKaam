import { Check, RotateCcw } from 'lucide-react';
import { DAILY_PLANS, STARTER_ROADMAP } from '../data/workData';
import { DailySlot, DeviceType } from '../types';

interface DailyGuideProps {
  activeSlot: DailySlot;
  completedTaskIds: string[];
  completedDays: number[];
  onChangeSlot: (slot: DailySlot) => void;
  onToggleTask: (taskId: string) => void;
  onResetSlotTasks: () => void;
  onToggleDay: (day: number) => void;
}

const SLOT_OPTIONS: Array<{ value: DailySlot; label: string; subtitle: string }> = [
  { value: '1h', label: '1 Hour', subtitle: 'Light side-income routine' },
  { value: '2h', label: '2 Hours', subtitle: 'Balanced daily plan' },
  { value: '3h', label: '3+ Hours', subtitle: 'Earnings + skill growth' },
];

const PERIODS: Array<'Subah' | 'Dopahar' | 'Shaam'> = ['Subah', 'Dopahar', 'Shaam'];

const PERIOD_LABEL: Record<'Subah' | 'Dopahar' | 'Shaam', string> = {
  Subah: 'Morning',
  Dopahar: 'Afternoon',
  Shaam: 'Evening',
};

const DEVICE_LABEL: Record<DeviceType, string> = {
  Mobile: 'Mobile',
  Laptop: 'Laptop',
  Dono: 'Both',
};

export function DailyGuide({
  activeSlot,
  completedTaskIds,
  completedDays,
  onChangeSlot,
  onToggleTask,
  onResetSlotTasks,
  onToggleDay,
}: DailyGuideProps) {
  const tasks = DAILY_PLANS[activeSlot];
  const doneCount = tasks.filter((task) => completedTaskIds.includes(task.id)).length;
  const percent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-10">
      {/* Header & Time Slot Selector */}
      <section className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-teal-700">Step-by-step daily routine</p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
            Daily Earning Guide
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Pick a daily routine based on the free time you have. Balance both mobile and laptop
            tasks so you stay consistent without burnout.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 shrink-0 self-start md:self-auto">
          {SLOT_OPTIONS.map((option) => {
            const active = activeSlot === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChangeSlot(option.value)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Progress Row */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {SLOT_OPTIONS.find((o) => o.value === activeSlot)?.subtitle}
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
              {doneCount} / {tasks.length} tasks done ({percent}%)
            </p>
          </div>

          <button
            type="button"
            onClick={onResetSlotTasks}
            disabled={doneCount === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Today’s Plan</span>
          </button>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-teal-700 transition-all duration-200"
            style={{ width: `${percent}%` }}
          />
        </div>
      </section>

      {/* Grouped Daily Tasks */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PERIODS.map((period) => {
          const periodTasks = tasks.filter((t) => t.period === period);
          if (periodTasks.length === 0) return null;

          return (
            <div key={period} className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                <h2 className="text-base font-bold text-slate-900">{PERIOD_LABEL[period]}</h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {periodTasks.length} {periodTasks.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>

              <div className="space-y-3">
                {periodTasks.map((task) => {
                  const checked = completedTaskIds.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                        checked
                          ? 'border-teal-200 bg-teal-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-500">
                          <span className="font-mono tabular-nums">{task.duration}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{DEVICE_LABEL[task.device]}</span>
                        </p>
                        <h3
                          className={`mt-1 text-sm font-semibold leading-snug ${
                            checked ? 'text-slate-500 line-through' : 'text-slate-900'
                          }`}
                        >
                          {task.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{task.tip}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* 7-Day Beginner Starter Roadmap */}
      <section className="space-y-4 border-t border-slate-200 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              7-Day Beginner Starter Roadmap
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              If you are starting from scratch today, follow these 7 simple steps across your first
              week.
            </p>
          </div>
          <p className="font-mono text-xs text-slate-500 tabular-nums">
            {completedDays.length} / 7 days complete
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
          {STARTER_ROADMAP.map((item) => {
            const done = completedDays.includes(item.day);
            return (
              <div
                key={item.day}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:gap-5 hover:bg-slate-50/70 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onToggleDay(item.day)}
                  className="flex items-center gap-3 sm:w-28 shrink-0 text-left"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors ${
                      done
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {done && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    Day {item.day}
                  </span>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3
                      className={`text-sm font-semibold ${
                        done ? 'text-slate-500 line-through' : 'text-slate-900'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span className="text-xs text-slate-500">· {item.focus}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{item.action}</p>
                </div>

                <div className="sm:w-64 shrink-0 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Outcome: </span>
                  {item.expectedOutcome}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
