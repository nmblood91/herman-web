import { useEffect, useState } from 'react';
import { loadProgress, onProgressChange, resetTrack, type Progress } from '../../lib/progress';

export interface StepInfo {
  slug: string;
  title: string;
  summary: string;
  time: string;
}

export interface StageInfo {
  title: string;
  description: string;
  anyOrder?: boolean;
  grid?: boolean;
  modules: { title: string; addOn?: { handle: string; title: string }; steps: StepInfo[] }[];
}

interface Props {
  track: string;
  stages: StageInfo[];
  // The number the first step gets.
  numberFrom?: number;
}

export default function TrackSteps({ track, stages, numberFrom = 1 }: Props) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    return onProgressChange(setProgress);
  }, []);

  const steps = stages.flatMap((s) => s.modules.flatMap((m) => m.steps));
  const number = new Map(steps.map((s, i) => [s.slug, i + numberFrom]));
  const done = (slug: string) => Boolean(progress?.steps[slug]?.done);
  const doneCount = steps.filter((s) => done(s.slug)).length;
  const pct = Math.round((doneCount / steps.length) * 100);
  const firstOpen = steps.findIndex((s) => !done(s.slug));
  const href = (slug: string) => `/guide/${track}/${slug}/`;

  const stepLink = (s: StepInfo) => (
    <li key={s.slug}>
      <a
        href={href(s.slug)}
        className="flex items-start gap-4 rounded-2xl border border-soil-100 bg-white p-4 no-underline transition hover:border-leaf-300 hover:no-underline"
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
            done(s.slug) ? 'bg-leaf-600 text-white' : 'bg-soil-100 text-soil-700'
          }`}
          aria-label={done(s.slug) ? 'Done' : `Step ${number.get(s.slug)}`}
        >
          {done(s.slug) ? '✓' : number.get(s.slug)}
        </span>
        <span className="flex-1">
          <span className="block font-semibold text-soil-900">{s.title}</span>
          <span className="block text-sm text-soil-700">{s.summary}</span>
        </span>
        <span className="shrink-0 text-sm text-soil-500">{s.time}</span>
      </a>
    </li>
  );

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
                {doneCount === 0 ? `Start at step ${numberFrom}` : `Resume at step ${firstOpen + numberFrom}`} →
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

      <div className="space-y-10">
        {stages.map((stage, si) => (
          <section key={stage.title}>
            <h2 className="text-xl font-bold text-leaf-900">
              {stages.length > 1 && <span className="text-soil-500">Stage {si + 1}: </span>}
              {stage.title}
              {stage.anyOrder && (
                <span className="ml-3 rounded-full bg-leaf-100 px-2.5 py-0.5 align-middle text-xs font-semibold text-leaf-800">any order</span>
              )}
            </h2>
            <p className="mt-1 text-sm text-soil-700">{stage.description}</p>
            {stage.grid ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {stage.modules.map((m) => {
                  const mDone = m.steps.every((s) => done(s.slug));
                  return (
                    <div key={m.title} className="rounded-2xl border border-soil-200 bg-soil-50 p-4">
                      <div className="mb-3 flex items-baseline justify-between gap-2">
                        <h3 className="font-bold text-soil-900">
                          {m.title}
                          {mDone && <span className="ml-2 text-sm font-semibold text-leaf-700">✓ done</span>}
                        </h3>
                        {m.addOn && (
                          <a href={`/shop/${m.addOn.handle}/`} className="text-xs text-soil-500">
                            Done for you in the {m.addOn.title.replace(/^Herman /, '')}
                          </a>
                        )}
                      </div>
                      <ol className="space-y-3">{m.steps.map(stepLink)}</ol>
                    </div>
                  );
                })}
              </div>
            ) : (
              <ol className="mt-4 space-y-3">{stage.modules.flatMap((m) => m.steps).map(stepLink)}</ol>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
