import { RATINGS } from '../../lib/recommend';
import { rate } from '../../lib/skillRatings';
import { useRatings } from './useRatings';

interface Props {
  skill: string;
  title: string;
  // Smaller buttons, for the cards on the skills page.
  compact?: boolean;
}

// Three buttons: "I got this", "I think I could", "Not for me". Pressing the
// chosen one again clears it.
export default function SkillRating({ skill, title, compact }: Props) {
  const current = useRatings()[skill];
  return (
    <div role="group" aria-label={`How do you feel about ${title}?`} className="flex flex-wrap gap-2">
      {RATINGS.map((r) => {
        const on = current === r.id;
        const tone = on
          ? r.id === 'got'
            ? 'border-leaf-600 bg-leaf-600 text-white'
            : r.id === 'could'
              ? 'border-amber-500 bg-amber-500 text-white'
              : 'border-soil-700 bg-soil-700 text-white'
          : 'border-soil-300 bg-white text-soil-700 hover:border-leaf-400';
        return (
          <button
            key={r.id}
            type="button"
            aria-pressed={on}
            onClick={() => rate(skill, r.id)}
            className={`rounded-full border font-semibold transition-colors ${compact ? 'px-3 py-1 text-xs' : 'px-4 py-2 text-sm'} ${tone}`}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );
}
