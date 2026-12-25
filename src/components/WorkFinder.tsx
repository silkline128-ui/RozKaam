import { ArrowRight, Bookmark, RotateCcw, Search, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORY_IMAGES, HERO_IMAGE } from '../data/workData';
import { DeviceType, PayoutMethod, WorkCategory, WorkOpportunity } from '../types';

interface WorkFinderProps {
  opportunities: WorkOpportunity[];
  savedIds: string[];
  checkedStepIds: string[];
  onToggleSave: (id: string) => void;
  onSelectWork: (work: WorkOpportunity) => void;
  onOpenDailyPlan: () => void;
  onOpenScams: () => void;
}

const CATEGORIES: Array<'All' | WorkCategory> = [
  'All',
  'Micro-Tasks',
  'Testing',
  'Affiliate',
  'Gig Starter',
];

const DEVICE_LABEL: Record<DeviceType, string> = {
  Mobile: 'Mobile',
  Laptop: 'Laptop',
  Dono: 'Mobile & Laptop',
};

const DIFFICULTY_LABEL: Record<WorkOpportunity['difficulty'], string> = {
  'Bahut Aasaan': 'Very Easy',
  Aasaan: 'Easy',
  'Thodi Practice': 'Some Practice',
};

const CATEGORY_SPOTLIGHTS: Array<{
  category: WorkCategory;
  title: string;
  desc: string;
  range: string;
}> = [
  {
    category: 'Micro-Tasks',
    title: 'Micro-Tasks & AI Data',
    desc: 'Short daily tasks, surveys, and AI labeling — start with zero prior skills.',
    range: 'Rs. 150–2,500 / day',
  },
  {
    category: 'Testing',
    title: 'Testing & AI Evaluation',
    desc: 'Test apps or evaluate Urdu/English AI prompts on your laptop for Payoneer USD payouts.',
    range: 'Rs. 700–3,500 / day',
  },
  {
    category: 'Affiliate',
    title: 'Reselling & Affiliate',
    desc: 'Share Markaz, Zarya, or Daraz links with zero inventory and earn commissions.',
    range: 'Rs. 150–1,500 / day',
  },
];

export function WorkFinder({
  opportunities,
  savedIds,
  checkedStepIds,
  onToggleSave,
  onSelectWork,
  onOpenDailyPlan,
  onOpenScams,
}: WorkFinderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | WorkCategory>('All');
  const [selectedDevice, setSelectedDevice] = useState<'All' | DeviceType>('All');
  const [selectedPayout, setSelectedPayout] = useState<'All' | PayoutMethod>('All');
  const [onlySaved, setOnlySaved] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const [failedCatImages, setFailedCatImages] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return opportunities.filter((item) => {
      if (onlySaved && !savedIds.includes(item.id)) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedDevice !== 'All') {
        if (selectedDevice === 'Dono' && item.device !== 'Dono') return false;
        if (selectedDevice === 'Mobile' && item.device === 'Laptop') return false;
        if (selectedDevice === 'Laptop' && item.device === 'Mobile') return false;
      }
      if (selectedPayout !== 'All' && item.payoutMethod !== selectedPayout) return false;
      if (query) {
        const haystack =
          `${item.name} ${item.shortTagline} ${item.category} ${item.payoutMethod} ${DEVICE_LABEL[item.device]}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [opportunities, onlySaved, savedIds, selectedCategory, selectedDevice, selectedPayout, searchQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedDevice !== 'All' ||
    selectedPayout !== 'All' ||
    onlySaved;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDevice('All');
    setSelectedPayout('All');
    setOnlySaved(false);
  };

  return (
    <div className="space-y-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7 py-2">
          <div>
            <p className="text-xs font-medium text-teal-700">
              Zero investment · Verified for Pakistan · JazzCash, EasyPaisa &amp; Payoneer
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Find legitimate online work from home and build daily earnings.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              12 zero-investment platforms that work in Pakistan without PayPal — complete with
              JazzCash, EasyPaisa, and Payoneer setup guides, realistic PKR ranges, and daily
              checklists.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenDailyPlan}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
              >
                <span>Start Today’s Plan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenScams}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <ShieldCheck className="h-4 w-4 text-teal-700" />
                <span>Check a Job Offer</span>
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-slate-200 pt-5">
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">12</p>
              <p className="mt-0.5 text-xs text-slate-500">Zero-fee options</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">Rs. 0</p>
              <p className="mt-0.5 text-xs text-slate-500">Joining or deposit fee</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {savedIds.length}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">Saved options</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-72 lg:h-full lg:min-h-[340px]">
            {!heroError ? (
              <img
                src={HERO_IMAGE}
                alt="Clean sunlit home workspace with laptop and smartphone"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-teal-50 p-6 text-center">
                <p className="font-display text-lg font-semibold text-slate-800">
                  Mobile + Laptop Home Desk
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Calm, practical daily workflow without clutter
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3 Visual Category Spotlights */}
      <section aria-label="Popular categories" className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CATEGORY_SPOTLIGHTS.map((spot) => {
          const isActive = selectedCategory === spot.category;
          const imgFailed = failedCatImages[spot.category];
          return (
            <button
              key={spot.category}
              type="button"
              onClick={() => {
                setSelectedCategory(isActive ? 'All' : spot.category);
                document.getElementById('work-directory')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-colors ${
                isActive
                  ? 'border-teal-600 bg-white'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                {!imgFailed ? (
                  <img
                    src={CATEGORY_IMAGES[spot.category]}
                    alt={spot.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedCatImages((prev) => ({ ...prev, [spot.category]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100 text-sm font-medium text-slate-600">
                    {spot.title}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold text-slate-900">{spot.title}</h2>
                    <span className="font-mono text-xs font-medium text-teal-700 tabular-nums shrink-0">
                      {spot.range}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{spot.desc}</p>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Filter Toolbar & Directory */}
      <section id="work-directory" className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Online Work Directory
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Showing <span className="font-mono tabular-nums">{filtered.length}</span> options ·
                Click any card to open its step-by-step guide
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search (e.g. JazzCash, Markaz, Payoneer)..."
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Segmented Control */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Device Filter */}
            <select
              value={selectedDevice}
              onChange={(e) => setSelectedDevice(e.target.value as 'All' | DeviceType)}
              aria-label="Device filter"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none"
            >
              <option value="All">Device: All</option>
              <option value="Mobile">Mobile compatible</option>
              <option value="Laptop">Laptop compatible</option>
              <option value="Dono">Best on Both</option>
            </select>

            {/* Payout Filter */}
            <select
              value={selectedPayout}
              onChange={(e) => setSelectedPayout(e.target.value as 'All' | PayoutMethod)}
              aria-label="Payout method filter"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none"
            >
              <option value="All">Payout: All</option>
              <option value="JazzCash / EasyPaisa">JazzCash / EasyPaisa</option>
              <option value="Payoneer">Payoneer (No PayPal)</option>
            </select>

            {/* Saved Toggle */}
            <button
              type="button"
              onClick={() => setOnlySaved((prev) => !prev)}
              className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors ${
                onlySaved
                  ? 'border-teal-600 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={onlySaved ? 'currentColor' : 'none'} />
              <span>Saved ({savedIds.length})</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Work Directory Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
            <h3 className="text-base font-semibold text-slate-900">
              No options match these filters
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              {onlySaved && savedIds.length === 0
                ? 'You have not bookmarked any platform yet. Click the bookmark icon on any card to save it here.'
                : 'Try adjusting your search keyword or clearing your active filters.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const saved = savedIds.includes(item.id);
              const doneSteps = item.setupSteps.filter((step) =>
                checkedStepIds.includes(step.id)
              ).length;

              return (
                <article
                  key={item.id}
                  onClick={() => onSelectWork(item)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-500/70"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs font-medium text-slate-500">
                        {item.category}
                        <span aria-hidden="true"> · </span>
                        {DEVICE_LABEL[item.device]}
                        <span aria-hidden="true"> · </span>
                        {DIFFICULTY_LABEL[item.difficulty]}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(item.id);
                        }}
                        aria-label={saved ? `Remove ${item.name} bookmark` : `Save ${item.name}`}
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${
                          saved
                            ? 'text-teal-700 hover:bg-teal-50'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 group-hover:text-teal-800">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.shortTagline}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-xs text-slate-500">Est. daily range</p>
                        <p className="font-mono text-base font-semibold text-teal-700 tabular-nums">
                          Rs. {item.dailyMinPkr.toLocaleString('en-PK')}–
                          {item.dailyMaxPkr.toLocaleString('en-PK')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">{item.payoutMethod}</p>
                        <p className="font-mono text-xs text-slate-700 tabular-nums">
                          {item.timeLabel}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono tabular-nums">
                        {doneSteps > 0
                          ? `Setup: ${doneSteps}/${item.setupSteps.length} done`
                          : 'Zero investment · Step guide'}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-teal-700 group-hover:underline">
                        Open guide
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
