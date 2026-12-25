import { Plus, Trash2 } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { EarningEntry, WorkCategory, WorkOpportunity } from '../types';

interface EarningLogProps {
  entries: EarningEntry[];
  opportunities: WorkOpportunity[];
  onAddEntry: (entry: Omit<EarningEntry, 'id'>) => void;
  onToggleStatus: (id: string) => void;
  onDeleteEntry: (id: string) => void;
}

const ESTIMATOR_RATES: Record<WorkCategory, { minHourly: number; maxHourly: number; note: string }> = {
  'Micro-Tasks': {
    minHourly: 160,
    maxHourly: 500,
    note: 'Surveys and AI labeling pay modestly due to occasional screen-outs (Payoneer / Dare.pk).',
  },
  Testing: {
    minHourly: 550,
    maxHourly: 1600,
    note: 'uTest bug testing and AI evaluation offer strong USD rates, though invites fluctuate.',
  },
  Affiliate: {
    minHourly: 250,
    maxHourly: 900,
    note: 'Markaz, Zarya, and Daraz Affiliate start slowly and grow steadily as repeat buyers build.',
  },
  'Gig Starter': {
    minHourly: 500,
    maxHourly: 1500,
    note: 'Fiverr and Upwork gigs (Payoneer → JazzCash/Bank) provide the most dependable long-term PKR income.',
  },
};

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function EarningLog({
  entries,
  opportunities,
  onAddEntry,
  onToggleStatus,
  onDeleteEntry,
}: EarningLogProps) {
  const today = getTodayIso();
  const [workName, setWorkName] = useState(opportunities[0]?.name ?? 'Markaz App');
  const [amountInput, setAmountInput] = useState('');
  const [date, setDate] = useState(today);
  const [status, setStatus] = useState<'Received' | 'Pending'>('Pending');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  // Estimator state
  const [estCategory, setEstCategory] = useState<WorkCategory>('Micro-Tasks');
  const [estHours, setEstHours] = useState(1.5);

  const stats = useMemo(() => {
    let todayTotal = 0;
    let receivedTotal = 0;
    let pendingTotal = 0;
    let totalAll = 0;

    for (const entry of entries) {
      totalAll += entry.amount;
      if (entry.date === today) todayTotal += entry.amount;
      if (entry.status === 'Received') receivedTotal += entry.amount;
      else pendingTotal += entry.amount;
    }

    const averagePerEntry = entries.length > 0 ? Math.round(totalAll / entries.length) : 0;

    return { todayTotal, receivedTotal, pendingTotal, averagePerEntry };
  }, [entries, today]);

  const estimate = useMemo(() => {
    const rate = ESTIMATOR_RATES[estCategory];
    const dailyMin = Math.round(rate.minHourly * estHours);
    const dailyMax = Math.round(rate.maxHourly * estHours);
    return {
      dailyMin,
      dailyMax,
      weeklyMin: dailyMin * 6,
      weeklyMax: dailyMax * 6,
      monthlyMin: dailyMin * 24,
      monthlyMax: dailyMax * 24,
      note: rate.note,
    };
  }, [estCategory, estHours]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericAmount = Number(amountInput);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError('Please enter a valid amount greater than Rs. 0.');
      return;
    }
    if (!workName.trim()) {
      setFormError('Please select a platform or work source.');
      return;
    }

    setFormError('');
    onAddEntry({
      date: date || today,
      workName: workName.trim(),
      amount: Math.round(numericAmount),
      status,
      note: note.trim(),
    });
    setAmountInput('');
    setNote('');
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-teal-700">Saved locally in your browser</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
          Earning Log &amp; Reality Estimator
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          Record your daily payouts and pending orders so you can clearly see which platforms give
          the best return for your time each month.
        </p>
      </section>

      {/* Summary Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Earned Today</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            Rs. {stats.todayTotal.toLocaleString('en-PK')}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Total Received</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-teal-700 tabular-nums">
            Rs. {stats.receivedTotal.toLocaleString('en-PK')}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Pending Payout</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-amber-700 tabular-nums">
            Rs. {stats.pendingTotal.toLocaleString('en-PK')}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Average / Entry</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            Rs. {stats.averagePerEntry.toLocaleString('en-PK')}
          </p>
        </div>
      </section>

      {/* Add Form + Table Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">Add New Entry</h2>

            <div>
              <label htmlFor="log-work" className="block text-xs font-medium text-slate-700">
                Work / Platform
              </label>
              <select
                id="log-work"
                value={workName}
                onChange={(e) => setWorkName(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
              >
                {opportunities.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
                <option value="Other Online Work">Other Online Work</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="log-amount" className="block text-xs font-medium text-slate-700">
                  Amount (Rs.)
                </label>
                <input
                  id="log-amount"
                  type="number"
                  min="1"
                  step="1"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="750"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="log-date" className="block text-xs font-medium text-slate-700">
                  Date
                </label>
                <input
                  id="log-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 font-mono text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700">Payout Status</span>
              <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
                {(['Pending', 'Received'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStatus(option)}
                    className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                      status === option
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="log-note" className="block text-xs font-medium text-slate-700">
                Short Note (Optional)
              </label>
              <input
                id="log-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. 2 orders delivered via Markaz"
                maxLength={80}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>

            {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}

            <button
              type="submit"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              <Plus className="h-4 w-4" />
              <span>Save Entry</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-slate-900">Recent Entries</h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {entries.length} {entries.length === 1 ? 'record' : 'records'}
              </span>
            </div>

            {entries.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <p className="text-sm font-semibold text-slate-900">No entries yet</p>
                <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                  Add your first received or pending earning using the form. Click any status link
                  later to switch between Pending and Received.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                      <th className="px-5 py-3">Date</th>
                      <th className="px-5 py-3">Platform</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Amount</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {entries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-5 py-3 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {entry.date}
                        </td>
                        <td className="px-5 py-3">
                          <p className="font-medium text-slate-900">{entry.workName}</p>
                          {entry.note && <p className="text-xs text-slate-500">{entry.note}</p>}
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onToggleStatus(entry.id)}
                            className={`text-xs font-semibold underline-offset-2 hover:underline ${
                              entry.status === 'Received' ? 'text-teal-700' : 'text-amber-700'
                            }`}
                          >
                            {entry.status}
                          </button>
                        </td>
                        <td className="px-5 py-3 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                          Rs. {entry.amount.toLocaleString('en-PK')}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onDeleteEntry(entry.id)}
                            aria-label={`Delete ${entry.workName} entry`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Realistic Earning Estimator */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Realistic Earning Estimator
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                An honest expected range assuming consistent effort 6 days a week.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <span className="block text-xs font-medium text-slate-700">Work Category</span>
                <div className="mt-1.5 flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                  {(Object.keys(ESTIMATOR_RATES) as WorkCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setEstCategory(cat)}
                      className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        estCategory === cat
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                  <label htmlFor="est-hours">Daily time commitment</label>
                  <span className="font-mono font-semibold text-teal-700 tabular-nums">
                    {estHours} hrs / day
                  </span>
                </div>
                <input
                  id="est-hours"
                  type="range"
                  min="0.5"
                  max="4"
                  step="0.5"
                  value={estHours}
                  onChange={(e) => setEstHours(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                  <span>0.5h</span>
                  <span>2h</span>
                  <span>4h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-500">Daily Range</p>
                <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                  Rs. {estimate.dailyMin.toLocaleString('en-PK')}–
                  {estimate.dailyMax.toLocaleString('en-PK')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Weekly (6d)</p>
                <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                  Rs. {estimate.weeklyMin.toLocaleString('en-PK')}–
                  {estimate.weeklyMax.toLocaleString('en-PK')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Monthly (24d)</p>
                <p className="mt-1 font-mono text-base font-semibold text-teal-700 tabular-nums">
                  Rs. {estimate.monthlyMin.toLocaleString('en-PK')}–
                  {estimate.monthlyMax.toLocaleString('en-PK')}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{estimate.note}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
