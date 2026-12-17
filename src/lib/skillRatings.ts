// The visitor's skill ratings ("I got this", "I think I could", "Not for me"),
// kept only in this browser's localStorage, like guide progress.
import type { Rating } from './recommend';

const KEY = 'herman:skills:v1';
const EVENT = 'herman:skill-ratings';

export type Ratings = Record<string, Rating>;

export function loadRatings(): Ratings {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) ?? '') as Ratings;
    return r && typeof r === 'object' ? r : {};
  } catch {
    return {};
  }
}

function save(r: Ratings) {
  localStorage.setItem(KEY, JSON.stringify(r));
  window.dispatchEvent(new CustomEvent<Ratings>(EVENT, { detail: r }));
}

// Set a skill's rating; the same rating again clears it.
export function rate(skill: string, rating: Rating) {
  const r = loadRatings();
  if (r[skill] === rating) delete r[skill];
  else r[skill] = rating;
  save(r);
}

export function clearRatings() {
  save({});
}

export function onRatingsChange(fn: (r: Ratings) => void): () => void {
  const handler = (e: Event) => fn((e as CustomEvent<Ratings>).detail);
  const storage = (e: StorageEvent) => e.key === KEY && fn(loadRatings());
  window.addEventListener(EVENT, handler);
  window.addEventListener('storage', storage); // other tabs
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener('storage', storage);
  };
}
