import { useEffect, useState } from 'react';
import { loadProgress, onProgressChange, type Progress } from '../../lib/progress';

// "3 of 12 done" on the guide's front page, plus a resume link if this
// track was the last one opened.
export default function TrackBadge({ track, steps }: { track: string; steps: string[] }) {
  const [p, setP] = useState<Progress | null>(null);
  useEffect(() => {
    setP(loadProgress());
    return onProgressChange(setP);
  }, []);
  if (!p) return null;
  const done = steps.filter((s) => p.steps[s]?.done).length;
  const last = p.lastStep?.track === track ? p.lastStep.step : null;
  if (!done && !last) return null;
  return (
    <p className="mt-3 text-sm text-leaf-800">
      {done} of {steps.length} done
      {last && (
        <>
          {' · '}
          <a href={`/guide/${track}/${last}/`}>pick up where you left off</a>
        </>
      )}
    </p>
  );
}
