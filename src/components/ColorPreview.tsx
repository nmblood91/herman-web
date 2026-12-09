import { useState, type CSSProperties } from 'react';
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

export default function ColorPreview() {
  const [view, setView] = useState(previewViews[0].id);
  const [choice, setChoice] = useState<Choice>(initial);
  const set = (id: GroupId, hex: string) => setChoice((c) => ({ ...c, [id]: hex }));
  const current = previewViews.find((v) => v.id === view)!;

  return (
    <div>
      <div className="relative isolate aspect-[16/10] w-full overflow-hidden rounded-3xl bg-[#343940]">
        <img src={`/preview/${view}.webp`} alt={current.alt} width={1600} height={1000} className="absolute inset-0 h-full w-full" />
        {groups.map((g) => {
          const mask = `url(/preview/${view}-${g.id}.png)`;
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

      <div role="tablist" aria-label="View" className="mt-3 flex flex-wrap gap-2">
        {previewViews.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === view}
            onClick={() => setView(v.id)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              v.id === view ? 'bg-leaf-700 text-white' : 'bg-soil-100 text-soil-700 hover:bg-soil-300/50'
            }`}
          >
            {v.label}
          </button>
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
