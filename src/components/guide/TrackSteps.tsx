import { useEffect, useState } from 'react';
import { loadProgress, onProgressChange, resetTrack, type Progress } from '../../lib/progress';

interface StepInfo {
  slug: string;
  title: string;
  summary: string;
  time: string;
}

interface Props {
  track: string;
  steps: StepInfo[];
}

export default function TrackSteps({ track, steps }: Props) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    return onProgressChange(setProgress);
  }, []);

  const done = (slug: string) => Boolean(progress?.steps[slug]?.done);
  const doneCount = steps.filter((s) => done(s.slug)).length;
  const pct = Math.round((doneCount / steps.length) * 100);
  const firstOpen = steps.findIndex((s) => !done(s.slug));
  const href = (slug: string) => `/guide/${track}/${slug}/`;

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-soil-100 bg-white p-5">
        <div className="mb-2 flex items-baseline justify-between text-sm">
          <span className="font-semibold">
            {doneCount} of {steps.length} steps done
          </span>
          <span className="text-soil-500">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-soil-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Track progress">
          <div className="h-full rounded-full bg-leaf-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
        {progress && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {firstOpen === -1 ? (
              <p className="font-semibold text-leaf-800">All done. Nice work.</p>
            ) : (
              <a className="btn btn-primary" href={href(steps[firstOpen].slug)}>
                {doneCount === 0 ? 'Start at step 1' : `Resume at step ${firstOpen + 1}`} →
              </a>
            )}
            {doneCount > 0 && (
              <button
                className="text-sm text-soil-500 underline"
                onClick={() => {
                  if (confirm('Clear your progress on this track?')) resetTrack(steps.map((s) => s.slug));
                }}
              >
                Start over
              </button>
            )}
          </div>
        )}
      </div>

      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={s.slug}>
            <a
              href={href(s.slug)}
              className="flex items-start gap-4 rounded-2xl border border-soil-100 bg-white p-4 no-underline transition hover:border-leaf-300 hover:no-underline"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  done(s.slug) ? 'bg-leaf-600 text-white' : 'bg-soil-100 text-soil-700'
                }`}
                aria-label={done(s.slug) ? 'Done' : `Step ${i + 1}`}
              >
                {done(s.slug) ? '✓' : i + 1}
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-soil-900">{s.title}</span>
                <span className="block text-sm text-soil-700">{s.summary}</span>
              </span>
              <span className="shrink-0 text-sm text-soil-500">{s.time}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
