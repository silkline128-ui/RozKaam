import { useCallback, useEffect, useState } from 'react';
import { DailyGuide } from './components/DailyGuide';
import { EarningLog } from './components/EarningLog';
import { ScamAlerts } from './components/ScamAlerts';
import { WorkDetailDrawer } from './components/WorkDetailDrawer';
import { WorkFinder } from './components/WorkFinder';
import { DAILY_PLANS, WORK_OPPORTUNITIES } from './data/workData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ActiveTab, DailySlot, EarningEntry, WorkOpportunity } from './types';

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'finder', label: 'Find Work' },
  { id: 'daily', label: 'Daily Guide' },
  { id: 'earnings', label: 'Earning Log' },
  { id: 'scams', label: 'Scam Alerts' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('finder');
  const [selectedWork, setSelectedWork] = useState<WorkOpportunity | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useLocalStorage<string[]>('rozkaam_saved_ids', []);
  const [checkedStepIds, setCheckedStepIds] = useLocalStorage<string[]>('rozkaam_checked_steps', []);
  const [activeSlot, setActiveSlot] = useLocalStorage<DailySlot>('rozkaam_daily_slot', '2h');
  const [completedTaskIds, setCompletedTaskIds] = useLocalStorage<string[]>(
    'rozkaam_completed_tasks',
    []
  );
  const [completedDays, setCompletedDays] = useLocalStorage<number[]>('rozkaam_completed_days', []);
  const [entries, setEntries] = useLocalStorage<EarningEntry[]>('rozkaam_earning_entries', []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved list.' : 'Bookmark saved.');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleToggleStep = (stepId: string) => {
    setCheckedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((item) => item !== stepId) : [...prev, stepId]
    );
  };

  const handleToggleDailyTask = (taskId: string) => {
    setCompletedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((item) => item !== taskId) : [...prev, taskId]
    );
  };

  const handleResetSlotTasks = () => {
    const slotIds = new Set(DAILY_PLANS[activeSlot].map((task) => task.id));
    setCompletedTaskIds((prev) => prev.filter((id) => !slotIds.has(id)));
    showToast('Today’s checklist has been reset.');
  };

  const handleToggleDay = (day: number) => {
    setCompletedDays((prev) =>
      prev.includes(day) ? prev.filter((item) => item !== day) : [...prev, day]
    );
  };

  const handleAddEntry = (entry: Omit<EarningEntry, 'id'>) => {
    const newEntry: EarningEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    setEntries((prev) => [newEntry, ...prev]);
    showToast(`Rs. ${entry.amount.toLocaleString('en-PK')} saved to Earning Log.`);
  };

  const handleToggleEntryStatus = (id: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Received' ? 'Pending' : 'Received' }
          : item
      )
    );
    showToast('Payout status updated.');
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    showToast('Entry deleted.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('finder')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            RozKaam
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-teal-700" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('daily')}
              className="whitespace-nowrap shrink-0 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
            >
              Today’s Plan
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Row */}
        <nav
          aria-label="Mobile navigation"
          className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-slate-100 px-4 py-2.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-teal-700' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'finder' && (
          <WorkFinder
            opportunities={WORK_OPPORTUNITIES}
            savedIds={savedIds}
            checkedStepIds={checkedStepIds}
            onToggleSave={handleToggleSave}
            onSelectWork={setSelectedWork}
            onOpenDailyPlan={() => navigateTo('daily')}
            onOpenScams={() => navigateTo('scams')}
          />
        )}

        {activeTab === 'daily' && (
          <DailyGuide
            activeSlot={activeSlot}
            completedTaskIds={completedTaskIds}
            completedDays={completedDays}
            onChangeSlot={setActiveSlot}
            onToggleTask={handleToggleDailyTask}
            onResetSlotTasks={handleResetSlotTasks}
            onToggleDay={handleToggleDay}
          />
        )}

        {activeTab === 'earnings' && (
          <EarningLog
            entries={entries}
            opportunities={WORK_OPPORTUNITIES}
            onAddEntry={handleAddEntry}
            onToggleStatus={handleToggleEntryStatus}
            onDeleteEntry={handleDeleteEntry}
          />
        )}

        {activeTab === 'scams' && <ScamAlerts />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            RozKaam — Educational guide for zero-investment online work in Pakistan. All progress is
            saved locally in your browser.
          </p>
          <p className="shrink-0">Never pay registration fees or share OTP/MPIN codes.</p>
        </div>
      </footer>

      {/* Detail Guide Drawer */}
      <WorkDetailDrawer
        work={selectedWork}
        isSaved={selectedWork ? savedIds.includes(selectedWork.id) : false}
        checkedStepIds={checkedStepIds}
        onClose={() => setSelectedWork(null)}
        onToggleSave={handleToggleSave}
        onToggleStep={handleToggleStep}
        onStartDailyPlan={() => navigateTo('daily')}
      />

      {/* Subtle Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-sm whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
