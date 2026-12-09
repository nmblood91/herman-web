// Guide progress, kept only in this browser's localStorage. Keyed by step
// slug, so a step shared between tracks (e.g. building the shelf) counts as
// done in every track it appears in.

const KEY = 'herman:guide:v1';
const EVENT = 'herman:progress';

export interface StepProgress {
  done: boolean;
  ticks: number[]; // indexes of ticked checklist items
}

export interface Progress {
  steps: Record<string, StepProgress>;
  lastStep?: { track: string; step: string };
  // Ticked ids in each list on a step page, such as the shopping list.
  lists?: Record<string, string[]>;
}

export function loadProgress(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '') as Progress;
    return p && typeof p.steps === 'object' ? p : { steps: {} };
  } catch {
    return { steps: {} };
  }
}

function save(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent<Progress>(EVENT, { detail: p }));
}

export function onProgressChange(fn: (p: Progress) => void): () => void {
  const handler = (e: Event) => fn((e as CustomEvent<Progress>).detail);
  const storage = (e: StorageEvent) => e.key === KEY && fn(loadProgress());
  window.addEventListener(EVENT, handler);
  window.addEventListener('storage', storage); // other tabs
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener('storage', storage);
  };
}

export function stepState(p: Progress, step: string): StepProgress {
  return p.steps[step] ?? { done: false, ticks: [] };
}

export function toggleTick(step: string, index: number) {
  const p = loadProgress();
  const s = stepState(p, step);
  const ticks = s.ticks.includes(index) ? s.ticks.filter((i) => i !== index) : [...s.ticks, index];
  p.steps[step] = { ...s, ticks };
  save(p);
}

export function listTicks(p: Progress, list: string): string[] {
  return p.lists?.[list] ?? [];
}

// Tick or untick ids in a list; with `on` unset, each id is flipped.
export function setListTicks(list: string, ids: string[], on?: boolean) {
  const p = loadProgress();
  const ticked = new Set(listTicks(p, list));
  for (const id of ids) {
    if (on ?? !ticked.has(id)) ticked.add(id);
    else ticked.delete(id);
  }
  p.lists = { ...p.lists, [list]: [...ticked] };
  save(p);
}

export function setDone(step: string, done: boolean) {
  const p = loadProgress();
  p.steps[step] = { ...stepState(p, step), done };
  save(p);
}

export function visit(track: string, step: string) {
  const p = loadProgress();
  p.lastStep = { track, step };
  save(p);
}

export function resetTrack(steps: string[]) {
  const p = loadProgress();
  for (const s of steps) delete p.steps[s];
  if (p.lastStep && steps.includes(p.lastStep.step)) delete p.lastStep;
  save(p);
}
