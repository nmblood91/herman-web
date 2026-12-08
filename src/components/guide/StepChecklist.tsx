import { useEffect, useState } from 'react';
import { loadProgress, onProgressChange, setDone, stepState, toggleTick, visit, type Progress } from '../../lib/progress';

interface Props {
  track: string;
  step: string;
  items: string[];
  nextHref?: string;
}

export default function StepChecklist({ track, step, items, nextHref }: Props) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    visit(track, step);
    setProgress(loadProgress());
    return onProgressChange(setProgress);
  }, [track, step]);

  const s = progress ? stepState(progress, step) : { done: false, ticks: [] };
  const allTicked = items.every((_, i) => s.ticks.includes(i));

  function finish() {
    setDone(step, true);
    if (nextHref) window.location.href = nextHref;
  }

  return (
    <section aria-labelledby="checklist-heading" className="my-8 rounded-2xl border border-leaf-200 bg-leaf-50 p-5">
      <h2 id="checklist-heading" className="mb-3 text-lg font-bold text-leaf-800">
        Before you move on
      </h2>
      {items.length > 0 && (
        <ul className="mb-4 space-y-2">
          {items.map((item, i) => (
            <li key={i}>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 accent-leaf-700"
                  checked={s.ticks.includes(i)}
                  onChange={() => toggleTick(step, i)}
                />
                <span className={s.ticks.includes(i) ? 'text-soil-500 line-through' : ''}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-3">
        {s.done ? (
          <>
            <span className="font-semibold text-leaf-800">✓ Step done</span>
            <button className="text-sm text-soil-500 underline" onClick={() => setDone(step, false)}>
              Mark not done
            </button>
            {nextHref && (
              <a className="btn btn-primary ml-auto" href={nextHref}>
                Next step →
              </a>
            )}
          </>
        ) : (
          <button className="btn btn-primary" onClick={finish}>
            {allTicked ? 'Done, next step →' : 'Mark done and continue →'}
          </button>
        )}
      </div>
    </section>
  );
}
