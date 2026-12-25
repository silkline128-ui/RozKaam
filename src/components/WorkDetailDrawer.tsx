import { AlertTriangle, Bookmark, Check, Laptop, Smartphone, X } from 'lucide-react';
import { useEffect } from 'react';
import { DeviceType, WorkOpportunity } from '../types';

interface WorkDetailDrawerProps {
  work: WorkOpportunity | null;
  isSaved: boolean;
  checkedStepIds: string[];
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onToggleStep: (stepId: string) => void;
  onStartDailyPlan: () => void;
}

const DEVICE_LABEL: Record<DeviceType, string> = {
  Mobile: 'Mobile',
  Laptop: 'Laptop',
  Dono: 'Mobile & Laptop',
};

export function WorkDetailDrawer({
  work,
  isSaved,
  checkedStepIds,
  onClose,
  onToggleSave,
  onToggleStep,
  onStartDailyPlan,
}: WorkDetailDrawerProps) {
  useEffect(() => {
    if (!work) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  const doneCount = work.setupSteps.filter((step) => checkedStepIds.includes(step.id)).length;
  const totalSteps = work.setupSteps.length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-work-title"
    >
      <div
        className="flex h-full w-full max-w-xl flex-col bg-white border-l border-slate-200 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">
              {work.category}
              <span aria-hidden="true"> · </span>
              {DEVICE_LABEL[work.device]}
              <span aria-hidden="true"> · </span>
              {work.payoutMethod}
            </p>
            <h2
              id="drawer-work-title"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
            >
              {work.name}
            </h2>
            <p className="mt-0.5 text-xs font-mono text-slate-500">{work.officialDomain}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(work.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark platform'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                isSaved
                  ? 'border-teal-600 bg-teal-50 text-teal-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 divide-y divide-slate-200 px-6 py-2">
          {/* Earning & Payout Summary */}
          <section className="py-5">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-500">Realistic Daily Range</p>
                <p className="mt-1 font-mono text-base font-semibold text-teal-700 tabular-nums">
                  Rs. {work.dailyMinPkr.toLocaleString('en-PK')}–
                  {work.dailyMaxPkr.toLocaleString('en-PK')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Daily Time</p>
                <p className="mt-1 font-mono text-base font-medium text-slate-900 tabular-nums">
                  {work.timeLabel}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-slate-500">Investment</p>
                <p className="mt-1 font-mono text-base font-medium text-slate-900 tabular-nums">
                  Rs. 0 (Free)
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">Payout Cycle: </span>
              {work.payoutCycle}
            </p>
          </section>

          {/* Overview & Reality Check */}
          <section className="py-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">How It Works</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{work.overview}</p>
            </div>
            <div className="rounded-lg bg-amber-50/70 px-4 py-3.5">
              <p className="text-xs font-semibold text-amber-900">Reality Check</p>
              <p className="mt-1 text-sm leading-relaxed text-amber-900/90">{work.realityCheck}</p>
            </div>
          </section>

          {/* Device Tips */}
          <section className="py-5">
            <h3 className="text-sm font-semibold text-slate-900">Mobile vs. Laptop Tips</h3>
            <div className="mt-3 space-y-3">
              <div className="flex items-start gap-3">
                <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <p className="text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-900">Mobile: </span>
                  {work.mobileTip}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <p className="text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-slate-900">Laptop: </span>
                  {work.laptopTip}
                </p>
              </div>
            </div>
          </section>

          {/* Requirements */}
          <section className="py-5">
            <h3 className="text-sm font-semibold text-slate-900">What You Need to Start</h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
              {work.requirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive Step-by-Step Setup Checklist */}
          <section className="py-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-sm font-semibold text-slate-900">Getting Started Checklist</h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {doneCount}/{totalSteps} done
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {work.setupSteps.map((step) => {
                const checked = checkedStepIds.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onToggleStep(step.id)}
                    className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors ${
                      checked
                        ? 'border-teal-200 bg-teal-50/50 text-slate-500'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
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
                    <span className={`text-sm leading-snug ${checked ? 'line-through' : ''}`}>
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Red Flags */}
          <section className="py-5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-700" />
              <h3 className="text-sm font-semibold text-red-900">What to Watch Out For</h3>
            </div>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
              {work.redFlags.map((flag) => (
                <li key={flag} className="leading-relaxed">
                  {flag}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <p className="text-xs text-slate-600">
            Verify official site:{' '}
            <span className="font-mono font-medium text-slate-900">{work.officialDomain}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartDailyPlan();
            }}
            className="whitespace-nowrap shrink-0 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            View Daily Plan
          </button>
        </div>
      </div>
    </div>
  );
}
