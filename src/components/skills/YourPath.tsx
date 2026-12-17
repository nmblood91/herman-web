import { recommend, READY_KIT, type PathProduct, type PathSkill } from '../../lib/recommend';
import { clearRatings } from '../../lib/skillRatings';
import { useRatings } from './useRatings';

interface Props {
  skills: PathSkill[];
  products: PathProduct[];
  currency: string;
  // Show the dollar totals. False while any price is still a draft (its
  // product has a "Price coming soon" label): the rules still use the
  // amounts, but visitors don't see them.
  showPrices: boolean;
}

const list = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

// The suggested kit and add-ons, from the visitor's skill ratings. It updates
// as they rate skills anywhere on the site.
export default function YourPath({ skills, products, currency, showPrices }: Props) {
  const ratings = useRatings();
  const r = recommend(skills, ratings, products);
  const name = (handle: string) => (products.find((p) => p.handle === handle)?.title ?? handle).replace(/^Herman /, '');
  const money = (n: number) => new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(n);
  const kitName = name(r.kit);

  const headline: Record<typeof r.why, string> = {
    'nothing-rated': 'Rate a few skills to see your path',
    maker: `The ${kitName}`,
    'add-ons': `The ${kitName}, with ${r.addOns.length === 1 ? 'an add-on' : 'some add-ons'}`,
    'no-add-on': `The ${kitName}`,
    'every-module': `The ${kitName}`,
    cheaper: `The ${kitName}`,
  };
  const reason: Record<typeof r.why, string> = {
    'nothing-rated':
      'Tap "I got this", "I think I could" or "Not for me" on each skill below. We\'ll suggest a kit, and which add-ons would take the rest off your list.',
    maker: "You're comfortable with everything the Maker Kit asks of you. You'll learn the most, and spend the least.",
    'add-ons': "Each add-on arrives with its part done, so you skip the skills you'd rather not do.",
    'no-add-on': "One of your \"not for me\" skills is part of every Maker build, and only the Ready Kit takes it off the list.",
    'every-module': 'Your "not for me" skills would need all four module packs, and that is the Ready Kit: every module built and tested.',
    cheaper: 'The Maker Kit with those add-ons would cost more than the Ready Kit, which comes with every module built and tested.',
  };

  return (
    <section aria-live="polite" className="rounded-3xl border border-leaf-200 bg-leaf-50 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-bold uppercase tracking-widest text-leaf-600">Your path</p>
        <p className="text-sm text-soil-500">
          {r.rated} of {r.total} skills rated
        </p>
      </div>
      <h2 className="mt-1 text-2xl font-bold text-leaf-900">{headline[r.why]}</h2>
      <p className="mt-2 text-soil-700">{reason[r.why]}</p>

      {r.addOns.length > 0 && (
        <ul className="mt-4 space-y-2">
          {r.addOns.map((a) => (
            <li key={a.handle} className="rounded-2xl bg-white p-3 text-sm">
              <a className="font-bold" href={`/shop/${a.handle}/`}>
                {name(a.handle)}
              </a>{' '}
              <span className="text-soil-700">takes off {list(a.skills)}.</span>
            </li>
          ))}
        </ul>
      )}

      {showPrices && r.makerTotal !== null && r.readyPrice !== null && r.why !== 'nothing-rated' && (
        <p className="mt-3 text-sm text-soil-700">
          {r.kit === READY_KIT ? 'Maker Kit with those add-ons' : r.addOns.length ? 'Your Maker path' : 'The Maker Kit'}:{' '}
          {money(r.makerTotal)}. The Ready Kit: {money(r.readyPrice)}.
        </p>
      )}

      {r.everyKit.length > 0 && (
        <p className="mt-3 text-sm text-soil-700">
          <strong>Every kit uses {list(r.everyKit)}.</strong> Watch the {r.everyKit.length === 1 ? 'video' : 'videos'}: these
          are the easy ones, and they come up even with the Ready Kit.
        </p>
      )}

      {r.practise.length > 0 && (
        <p className="mt-3 text-sm text-soil-700">
          <strong>Watch first:</strong> {list(r.practise)}. You said you think you could, and a few minutes of video
          usually settles it.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {r.why !== 'nothing-rated' && (
          <a className="btn btn-primary" href={`/shop/${r.kit}/`}>
            See the {kitName}
          </a>
        )}
        {r.rated > 0 && (
          <button type="button" className="text-sm text-soil-500 underline hover:text-soil-700" onClick={clearRatings}>
            Start over
          </button>
        )}
      </div>
    </section>
  );
}
