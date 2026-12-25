import { AlertTriangle, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SCAM_ALERTS, SCAM_QUESTIONS } from '../data/workData';

export function ScamAlerts() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;

  const evaluation = useMemo(() => {
    if (answeredCount === 0) return null;

    let riskScore = 0;
    const triggered: string[] = [];

    for (const q of SCAM_QUESTIONS) {
      if (answers[q.id] === true) {
        riskScore += q.weight;
        triggered.push(q.helper);
      }
    }

    if (riskScore >= 4 || answers['q-fee'] === true || answers['q-pin'] === true) {
      return {
        level: 'danger' as const,
        title: 'Likely a Scam — Stay Away',
        summary:
          'No legitimate online job asks for upfront money, deposits, OTPs, or your JazzCash/EasyPaisa MPIN. Block this contact immediately.',
        triggered,
      };
    }

    if (riskScore >= 2) {
      return {
        level: 'warning' as const,
        title: 'Be Cautious — Verify First',
        summary:
          'This offer has noticeable warning signs. Verify the official website, LinkedIn profile, and real user reviews before sharing any details.',
        triggered,
      };
    }

    return {
      level: 'safe' as const,
      title: 'Looks Safe So Far',
      summary:
        'No major red flags were selected, but always protect your MPIN, OTP codes, and never send advance payments.',
      triggered: [],
    };
  }, [answers, answeredCount]);

  const setAnswer = (id: string, value: boolean) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const resetChecker = () => {
    setAnswers({});
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-teal-700">Zero-investment safety guide</p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
          Scam Alerts &amp; Offer Safety Checker
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          If you received a work-from-home offer on WhatsApp, Telegram, or by phone, answer these 5
          quick questions in 30 seconds before joining.
        </p>
      </section>

      {/* Interactive 5-Question Checker */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-3">
          {SCAM_QUESTIONS.map((item, idx) => {
            const val = answers[item.id];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-slate-400 tabular-nums">
                    Check {idx + 1} of {SCAM_QUESTIONS.length}
                  </p>
                  <h2 className="mt-0.5 text-sm font-semibold leading-snug text-slate-900">
                    {item.question}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">{item.helper}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAnswer(item.id, true)}
                    className={`min-h-[40px] min-w-[68px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      val === true
                        ? 'border-red-700 bg-red-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnswer(item.id, false)}
                    className={`min-h-[40px] min-w-[68px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      val === false
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-slate-500">Live Safety Verdict</p>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {answeredCount} / {SCAM_QUESTIONS.length} answered
              </span>
            </div>

            {!evaluation ? (
              <div className="mt-6 py-4">
                <p className="text-base font-semibold text-slate-900">
                  Select Yes or No for each question
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  As soon as you answer, your instant safety verdict and recommended next step will
                  appear here.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div
                  className={`flex items-start gap-3 rounded-lg p-4 ${
                    evaluation.level === 'danger'
                      ? 'bg-red-50 text-red-900'
                      : evaluation.level === 'warning'
                        ? 'bg-amber-50 text-amber-900'
                        : 'bg-teal-50 text-teal-900'
                  }`}
                >
                  {evaluation.level === 'danger' ? (
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
                  ) : evaluation.level === 'warning' ? (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  ) : (
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  )}
                  <div>
                    <h3 className="text-base font-bold leading-snug">{evaluation.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed opacity-90">{evaluation.summary}</p>
                  </div>
                </div>

                {evaluation.triggered.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-slate-700">Warning signs flagged:</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                      {evaluation.triggered.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="button"
                  onClick={resetChecker}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Check Another Offer</span>
                </button>
              </div>
            )}

            <div className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
              Golden Rule: If you have to pay money to earn money, it is a scam — not a job. FIA
              Cyber Crime helpline Pakistan:{' '}
              <span className="font-mono font-semibold text-slate-800">1991</span>
            </div>
          </div>
        </div>
      </section>

      {/* Common Scams Reference */}
      <section className="space-y-4 border-t border-slate-200 pt-8">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Most Common Online Work Scams in Pakistan
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Learn to spot these 4 patterns early so your money and personal data stay safe.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SCAM_ALERTS.map((scam) => (
            <article key={scam.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-slate-900">{scam.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{scam.howItWorks}</p>
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
                <p className="text-amber-900">
                  <span className="font-semibold">Warning sign: </span>
                  {scam.warningSign}
                </p>
                <p className="text-teal-900">
                  <span className="font-semibold">Safe rule: </span>
                  {scam.safeRule}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
