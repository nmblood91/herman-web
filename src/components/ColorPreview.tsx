import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { filaments, framePresets, groups, previewViews, shelfOptions, type GroupId, type Swatch } from '../data/colors';

// Rendered images of the planter, recoloured in the browser: each colour
// group is a mask over a white render, filled with the chosen colour and
// multiplied over it, so the render's shading carries through.

type Choice = Record<GroupId, string>;

const initial = Object.fromEntries(groups.map((g) => [g.id, g.default])) as Choice;

function nameOf(hex: string, list: Swatch[]): string | undefined {
  return list.find((s) => s.hex.toLowerCase() === hex.toLowerCase())?.name;
}

function SwatchButton({ swatch, selected, onPick }: { swatch: Swatch; selected: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      title={swatch.name}
      aria-label={swatch.name}
      aria-pressed={selected}
      onClick={onPick}
      className={`h-8 w-8 rounded-full border border-soil-300 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-600 ${
        selected ? 'ring-2 ring-leaf-700 ring-offset-2' : ''
      }`}
      style={{ backgroundColor: swatch.hex }}
    />
  );
}

const arrow =
  'absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-xl text-soil-700 shadow hover:bg-white focus-visible:outline-2 focus-visible:outline-leaf-600';

export default function ColorPreview() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<Choice>(initial);
  const set = (id: GroupId, hex: string) => setChoice((c) => ({ ...c, [id]: hex }));
  const track = useRef<HTMLDivElement>(null);

  // The track scrolls (swipe, trackpad or the buttons); the dots follow it.
  useEffect(() => {
    const el = track.current!;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current!;
    const n = previewViews.length;
    el.scrollTo({ left: (((i % n) + n) % n) * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="relative" aria-roledescription="carousel" aria-label="Herman in your colours">
        <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto rounded-3xl bg-[#ececec] [scrollbar-width:none]">
          {previewViews.map((v, i) => (
            <div
              key={v.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${previewViews.length}: ${v.label}`}
              className="relative isolate aspect-[4/3] w-full shrink-0 snap-center"
            >
              <img
                src={`/preview/${v.id}.webp`}
                alt={v.alt}
                width={1600}
                height={1200}
                loading={i === 0 ? 'eager' : 'lazy'}
                className="absolute inset-0 h-full w-full"
              />
              {groups.map((g) => {
                const mask = `url(/preview/${v.id}-${g.id}.png)`;
                const style: CSSProperties = {
                  backgroundColor: choice[g.id],
                  mixBlendMode: 'multiply',
                  maskImage: mask,
                  WebkitMaskImage: mask,
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                };
                return <div key={g.id} aria-hidden="true" className="absolute inset-0" style={style} />;
              })}
            </div>
          ))}
        </div>
        <button type="button" aria-label="Previous view" onClick={() => go(index - 1)} className={`${arrow} left-3`}>
          ‹
        </button>
        <button type="button" aria-label="Next view" onClick={() => go(index + 1)} className={`${arrow} right-3`}>
          ›
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-2">
        {previewViews.map((v, i) => (
          <button
            key={v.id}
            type="button"
            aria-label={`Show ${v.label}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className="h-2.5 w-2.5 rounded-full bg-gray-400 aria-[current=true]:bg-leaf-700"
          />
        ))}
      </div>

      <div className="mt-5 space-y-4">
        {groups.map((g) => {
          const list = g.kind === 'filament' ? filaments : g.kind === 'shelf' ? shelfOptions : framePresets;
          const picked = nameOf(choice[g.id], list) ?? choice[g.id].toUpperCase();
          return (
            <fieldset key={g.id}>
              <legend className="text-sm">
                <span className="font-bold">{g.label}</span>
                <span className="text-soil-500"> · {picked}</span>
              </legend>
              <p className="text-xs text-soil-500">{g.hint}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {list.map((s) => (
                  <SwatchButton key={s.hex} swatch={s} selected={s.hex.toLowerCase() === choice[g.id].toLowerCase()} onPick={() => set(g.id, s.hex)} />
                ))}
                {g.kind === 'paint' && (
                  <label className="ml-1 inline-flex cursor-pointer items-center gap-2 text-sm text-soil-700">
                    <input type="color" value={choice[g.id]} onChange={(e) => set(g.id, e.target.value)} className="h-8 w-10 cursor-pointer rounded border border-soil-300 bg-white p-0.5" />
                    Any colour
                  </label>
                )}
              </div>
            </fieldset>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-soil-500">Printed parts come in Bambu Lab PLA Basic.</p>
    </div>
  );
}
