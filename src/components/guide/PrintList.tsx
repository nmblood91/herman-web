import { useEffect, useState } from 'react';
import { listTicks, loadProgress, onProgressChange, setListTicks, type Progress } from '../../lib/progress';
import { printedParts } from '../../data/printed';

// The Print the parts step's checklist: tick each part as it comes off the
// printer, and again once its inserts are in. Saved in this browser only.

const LIST = 'printed';
const insertsId = (part: string) => `inserts:${part}`;

export default function PrintList() {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    return onProgressChange(setProgress);
  }, []);

  const ticked = new Set(progress ? listTicks(progress, LIST) : []);
  const parts = printedParts.flatMap((s) => s.parts);
  const withInserts = parts.filter((p) => p.inserts);
  const printedCount = parts.filter((p) => ticked.has(p.id)).length;
  const insertedCount = withInserts.filter((p) => ticked.has(insertsId(p.id))).length;
  const total = parts.length + withInserts.length;
  const pct = Math.round(((printedCount + insertedCount) / total) * 100);

  return (
    <section aria-labelledby="print-list-heading" className="not-prose my-8 rounded-2xl border border-soil-100 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="print-list-heading" className="text-lg font-bold text-leaf-900">
          Print list
        </h2>
        <span className="text-sm text-soil-700" aria-live="polite">
          {printedCount} of {parts.length} printed · {insertedCount} of {withInserts.length} with inserts in
        </span>
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-soil-100" aria-hidden="true">
        <div className="h-full rounded-full bg-leaf-600 transition-all" style={{ width: `${pct}%` }} />
      </div>

      <div className="space-y-6">
        {printedParts.map((section) => (
          <div key={section.id}>
            <h3 className="mb-2 font-bold text-leaf-800">{section.title}</h3>
            <ul className="divide-y divide-soil-100">
              {section.parts.map((part) => {
                const printed = ticked.has(part.id);
                const inserted = ticked.has(insertsId(part.id));
                const done = printed && (!part.inserts || inserted);
                return (
                  <li key={part.id} className="flex flex-wrap items-start gap-x-6 gap-y-1 py-2">
                    <label className="flex flex-1 cursor-pointer items-start gap-3" style={{ minWidth: '14rem' }}>
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 accent-leaf-700"
                        checked={printed}
                        onChange={() => setListTicks(LIST, [part.id])}
                      />
                      <span className={done ? 'text-soil-500 line-through' : ''}>
                        <strong>{part.name}</strong>
                        {part.qty > 1 && <span> × {part.qty}</span>}
                        {part.grams !== undefined && (
                          <span className="ml-2 text-sm text-soil-500">
                            {part.grams} g{part.qty > 1 ? ' each' : ''}
                          </span>
                        )}
                      </span>
                    </label>
                    {part.inserts && (
                      <label className="flex cursor-pointer items-start gap-2 pl-7 text-sm sm:pl-0">
                        <input
                          type="checkbox"
                          className="mt-0.5 h-4 w-4 accent-leaf-700"
                          checked={inserted}
                          onChange={() => setListTicks(LIST, [insertsId(part.id)])}
                        />
                        <span className={inserted ? 'text-soil-500 line-through' : 'text-soil-700'}>
                          Inserts in: {part.inserts}
                          {part.qty > 1 ? ' each' : ''}
                        </span>
                      </label>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {ticked.size > 0 && (
        <button
          type="button"
          className="mt-6 text-sm text-soil-500 underline"
          onClick={() => {
            if (confirm('Clear every tick on the print list?')) setListTicks(LIST, [...ticked], false);
          }}
        >
          Start the list over
        </button>
      )}
    </section>
  );
}
