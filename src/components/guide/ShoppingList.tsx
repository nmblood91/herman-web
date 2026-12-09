import { useEffect, useState } from 'react';
import { listTicks, loadProgress, onProgressChange, setListTicks, type Progress } from '../../lib/progress';
import { shoppingList } from '../../data/shopping';

// The Buy parts step's list: tick each part off as you order it. A section
// an add-on covers can be crossed off in one go. Saved in this browser only.

const LIST = 'shopping';
const addOnId = (section: string) => `addon:${section}`;

export default function ShoppingList() {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    return onProgressChange(setProgress);
  }, []);

  const ticked = new Set(progress ? listTicks(progress, LIST) : []);
  const covered = (section: string) => ticked.has(addOnId(section));
  const isDone = (section: string, item: string) => covered(section) || ticked.has(item);

  const all = shoppingList.flatMap((s) => s.items.map((i) => ({ section: s.id, item: i.id })));
  const doneCount = all.filter((x) => isDone(x.section, x.item)).length;
  const pct = Math.round((doneCount / all.length) * 100);

  return (
    <section aria-labelledby="shopping-heading" className="not-prose my-8 rounded-2xl border border-soil-100 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="shopping-heading" className="text-lg font-bold text-leaf-900">
          Your shopping list
        </h2>
        <span className="text-sm text-soil-700" aria-live="polite">
          {doneCount === all.length ? 'Everything crossed off.' : `${doneCount} of ${all.length} crossed off`}
        </span>
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-soil-100" aria-hidden="true">
        <div className="h-full rounded-full bg-leaf-600 transition-all" style={{ width: `${pct}%` }} />
      </div>

      <div className="space-y-6">
        {shoppingList.map((section) => {
          const isCovered = covered(section.id);
          return (
            <div key={section.id}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-leaf-800">{section.title}</h3>
                {section.addOn && (
                  <label className="flex cursor-pointer items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-3 py-1 text-sm">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-leaf-700"
                      checked={isCovered}
                      onChange={() => setListTicks(LIST, [addOnId(section.id)])}
                    />
                    I bought the {section.addOn.name}
                  </label>
                )}
              </div>
              {isCovered && <p className="mb-2 text-sm text-soil-500">In your {section.addOn?.name}: nothing to buy here.</p>}
              <ul className="space-y-2">
                {section.items.map((item) => {
                  const done = isDone(section.id, item.id);
                  return (
                    <li key={item.id}>
                      <label className={`flex items-start gap-3 ${isCovered ? 'cursor-default' : 'cursor-pointer'}`}>
                        <input
                          type="checkbox"
                          className="mt-1 h-4 w-4 accent-leaf-700"
                          checked={done}
                          disabled={isCovered}
                          onChange={() => setListTicks(LIST, [item.id])}
                        />
                        <span className={done ? 'text-soil-500 line-through' : ''}>
                          {item.href ? (
                            <a href={item.href} target="_blank" rel="noopener" className="font-semibold text-leaf-700">
                              {item.name}
                            </a>
                          ) : (
                            <strong>{item.name}</strong>
                          )}
                          {item.note && <span>, {item.note}</span>}
                          {item.source && (
                            <span className="ml-2 inline-block rounded-full bg-soil-100 px-2 py-0.5 text-xs text-soil-700 no-underline">
                              {item.source}
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {doneCount > 0 && (
        <button
          type="button"
          className="mt-6 text-sm text-soil-500 underline"
          onClick={() => {
            if (confirm('Clear every tick on the shopping list?')) setListTicks(LIST, [...ticked], false);
          }}
        >
          Start the list over
        </button>
      )}
    </section>
  );
}
