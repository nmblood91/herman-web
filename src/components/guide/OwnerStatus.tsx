import { useEffect, useState } from 'react';

// Asks the gate whether this browser is signed in as an owner, and shows
// sign-in or sign-out to match. Shows nothing where the gate isn't running
// (the dev server), since the steps aren't locked there.
export default function OwnerStatus({ returnTo = '/guide/' }: { returnTo?: string }) {
  const [state, setState] = useState<'unknown' | 'owner' | 'guest'>('unknown');

  useEffect(() => {
    fetch('/members/status.php', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((s: { owner: boolean }) => setState(s.owner ? 'owner' : 'guest'))
      .catch(() => setState('unknown'));
  }, []);

  if (state === 'unknown') return null;
  if (state === 'owner')
    return (
      <p className="rounded-xl bg-leaf-50 px-4 py-3 text-sm text-leaf-900">
        You're signed in as a Herman owner. Every step is open. <a href="/members/logout.php">Sign out</a>
      </p>
    );
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <span className="flex-1">
        The steps are for Herman owners. Sign in with the email you ordered with to open them. Anyone can see this list.
      </span>
      <a className="btn btn-primary py-1.5 text-sm" href={`/members/login.php?return=${encodeURIComponent(returnTo)}`}>
        Sign in
      </a>
    </div>
  );
}
