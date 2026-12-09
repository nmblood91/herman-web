import { useEffect, useMemo, useState } from 'react';

// The dev-only shot list (/dev/shots/): every video, photo and 3D model the
// guide still needs, to tick off while filming. Ticks live in this browser's
// localStorage, apart from the guide's own progress.

export type Kind = 'video' | 'photo' | 'still' | 'render' | 'screenshot' | 'model';

export interface ShotPage {
  id: string;
  title: string;
  group: string;
  href: string;
  walkthrough?: { format: string; length: string; beats: string[] };
  shots: { kind: Kind; desc: string }[];
}

interface Item {
  key: string;
  kind: Kind;
  title: string;
  detail?: string;
  beats?: string[];
  minutes: number;
}

const KEY = 'herman:dev:shots:v1';
const KINDS: Kind[] = ['video', 'photo', 'still', 'render', 'screenshot', 'model'];
const KIND_LABEL: Record<Kind, string> = {
  video: 'Video',
  photo: 'Photo',
  still: 'Video still',
  render: 'Render',
  screenshot: 'Screenshot',
  model: '3D model',
};
const KIND_STYLE: Record<Kind, string> = {
  video: 'bg-leaf-100 text-leaf-800',
  photo: 'bg-soil-100 text-soil-800',
  still: 'bg-sky-100 text-sky-800',
  render: 'bg-violet-100 text-violet-800',
  screenshot: 'bg-slate-100 text-slate-800',
  model: 'bg-amber-100 text-amber-800',
};
const VIDEO_TITLE: Record<string, string> = { 'Skills videos': 'Skills video', Marketing: 'Marketing video' };

const minutes = (length: string) => Number(length.match(/\d+/)?.[0] ?? 0);

function itemsOf(page: ShotPage): Item[] {
  const items: Item[] = [];
  const w = page.walkthrough;
  if (w) {
    items.push({
      // Keyed by page, so editing the outline keeps the tick.
      key: `${page.id}|video`,
      kind: 'video',
      title: VIDEO_TITLE[page.group] ?? 'Walkthrough',
      detail: `${w.format}, about ${w.length}`,
      beats: w.beats,
      minutes: minutes(w.length),
    });
  }
  for (const s of page.shots) {
    // Keyed by its description: rewording a shot makes it a new one.
    items.push({ key: `${page.id}|${s.kind}|${s.desc}`, kind: s.kind, title: s.desc, minutes: 0 });
  }
  return items;
}

function load(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

export default function ShotList({ pages }: { pages: ShotPage[] }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const [hideDone, setHideDone] = useState(false);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<Set<string>>(new Set());

  useEffect(() => setDone(load()), []);

  function toggle(key: string) {
    const next = new Set(done);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setDone(next);
    localStorage.setItem(KEY, JSON.stringify([...next]));
  }

  const all = useMemo(() => pages.map((p) => ({ page: p, items: itemsOf(p) })), [pages]);
  const flat = all.flatMap((x) => x.items);

  const totals = KINDS.map((k) => {
    const of = flat.filter((i) => i.kind === k);
    return { kind: k, total: of.length, done: of.filter((i) => done.has(i.key)).length };
  }).filter((t) => t.total > 0);
  const videoMinutes = flat.filter((i) => i.kind === 'video').reduce((s, i) => s + i.minutes, 0);
  const videoMinutesLeft = flat.filter((i) => i.kind === 'video' && !done.has(i.key)).reduce((s, i) => s + i.minutes, 0);

  const q = query.trim().toLowerCase();
  const visible = all
    .map(({ page, items }) => ({
      page,
      items: items.filter(
        (i) =>
          (kind === 'all' || i.kind === kind) &&
          !(hideDone && done.has(i.key)) &&
          (!q || `${page.title} ${i.title} ${i.beats?.join(' ') ?? ''}`.toLowerCase().includes(q)),
      ),
    }))
    .filter((x) => x.items.length > 0);

  const groups = [...new Set(visible.map((x) => x.page.group))];
  const hm = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`);

  return (
    <div>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {totals.map((t) => (
          <button
            key={t.kind}
            type="button"
            onClick={() => setKind(kind === t.kind ? 'all' : t.kind)}
            className={`rounded-2xl border p-4 text-left ${kind === t.kind ? 'border-leaf-600 bg-leaf-50' : 'border-soil-100 bg-white'}`}
          >
            <div className="text-sm font-bold text-soil-700">{KIND_LABEL[t.kind]}s</div>
            <div className="text-2xl font-bold text-leaf-900">
              {t.done} <span className="text-base font-normal text-soil-500">of {t.total} done</span>
            </div>
            {t.kind === 'video' && (
              <div className="text-xs text-soil-500">
                {hm(videoMinutesLeft)} left of about {hm(videoMinutes)}
              </div>
            )}
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-soil-100">
              <div className="h-full rounded-full bg-leaf-600" style={{ width: `${t.total ? (t.done / t.total) * 100 : 0}%` }} />
            </div>
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-4 text-sm">
        <input
          type="search"
          placeholder="Search steps, shots and beats"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-w-56 flex-1 rounded-lg border border-soil-200 px-3 py-2"
        />
        <select value={kind} onChange={(e) => setKind(e.target.value as Kind | 'all')} className="rounded-lg border border-soil-200 px-3 py-2">
          <option value="all">Everything</option>
          {KINDS.map((k) => (
            <option key={k} value={k}>
              {KIND_LABEL[k]}s
            </option>
          ))}
        </select>
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" className="h-4 w-4 accent-leaf-700" checked={hideDone} onChange={() => setHideDone(!hideDone)} />
          Hide done
        </label>
      </div>

      {visible.length === 0 && <p className="text-soil-500">Nothing left here.</p>}

      {groups.map((group) => (
        <section key={group} className="mb-10">
          <h2 className="mb-3 text-2xl font-bold text-leaf-900">{group}</h2>
          <div className="space-y-3">
            {visible
              .filter((x) => x.page.group === group)
              .map(({ page, items }) => (
                <div key={page.id} className="rounded-2xl border border-soil-100 bg-white p-4">
                  <h3 className="mb-2 font-bold">
                    <a href={page.href} target="_blank" rel="noopener" className="text-leaf-800">
                      {page.title}
                    </a>
                  </h3>
                  <ul className="space-y-2">
                    {items.map((i) => {
                      const isDone = done.has(i.key);
                      const isOpen = open.has(i.key);
                      return (
                        <li key={i.key}>
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              className="mt-1 h-4 w-4 shrink-0 accent-leaf-700"
                              checked={isDone}
                              onChange={() => toggle(i.key)}
                              aria-label={`${KIND_LABEL[i.kind]}: ${i.title}`}
                            />
                            <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${KIND_STYLE[i.kind]}`}>{KIND_LABEL[i.kind]}</span>
                            <div className={`flex-1 text-sm ${isDone ? 'text-soil-500 line-through' : ''}`}>
                              <span>{i.title}</span>
                              {i.detail && <span className="text-soil-500"> · {i.detail}</span>}
                              {i.beats && (
                                <button
                                  type="button"
                                  className="ml-2 text-xs text-leaf-700 underline"
                                  onClick={() => {
                                    const next = new Set(open);
                                    if (isOpen) next.delete(i.key);
                                    else next.add(i.key);
                                    setOpen(next);
                                  }}
                                >
                                  {isOpen ? 'hide beats' : `${i.beats.length} beats`}
                                </button>
                              )}
                              {i.beats && isOpen && (
                                <ol className="mt-2 list-decimal space-y-1 pl-5 text-soil-700">
                                  {i.beats.map((b, n) => (
                                    <li key={n}>{b}</li>
                                  ))}
                                </ol>
                              )}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
