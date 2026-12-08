import { useEffect, useState } from 'react';

interface Download {
  id: string;
  title: string;
  description: string;
  version: string;
  kits: string[];
}

const kitNames: Record<string, string> = { diy: 'Print-It-Yourself', prewired: 'Pre-Wired Kit' };

type Status = { owner: boolean; kits: string[] } | 'loading' | 'unavailable';

export default function DownloadsList({ downloads }: { downloads: Download[] }) {
  const [status, setStatus] = useState<Status>('loading');
  const params = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search);
  const missing = params?.get('missing');
  const denied = params?.get('denied');

  useEffect(() => {
    fetch('/members/status.php', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((s) => setStatus({ owner: Boolean(s.owner), kits: Array.isArray(s.kits) ? s.kits : [] }))
      .catch(() => setStatus('unavailable'));
  }, []);

  if (status === 'loading') return <p className="text-soil-500">Checking your sign-in…</p>;
  if (status === 'unavailable')
    return <p className="text-soil-500">Downloads work on the live site only (they need the server's sign-in check).</p>;

  if (!status.owner)
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-900">
        <p>Sign in with the email address you ordered with to see the downloads that came with your kit.</p>
        <a className="btn btn-primary mt-4" href="/members/login.php?return=%2Fdownloads%2F">
          Sign in
        </a>
      </div>
    );

  const titleOf = (id: string | null | undefined) => downloads.find((d) => d.id === id)?.title ?? 'That file';

  return (
    <div className="space-y-4">
      {missing && (
        <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
          {titleOf(missing)} isn't available right now. We've been notified; please try again later or contact support.
        </p>
      )}
      {denied && (
        <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
          {titleOf(denied)} comes with a different kit from the one on your account.
        </p>
      )}
      <ul className="space-y-4">
        {downloads.map((d) => {
          const yours = d.kits.some((k) => status.kits.includes(k));
          return (
            <li key={d.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-soil-100 bg-white p-5">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-soil-900">
                  {d.title} <span className="text-sm font-normal text-soil-500">v{d.version}</span>
                </p>
                <p className="text-sm text-soil-700">{d.description}</p>
              </div>
              {yours ? (
                <a className="btn btn-primary" href={`/members/download.php?id=${encodeURIComponent(d.id)}`}>
                  Download
                </a>
              ) : (
                <span className="text-sm text-soil-500">Comes with the {d.kits.map((k) => kitNames[k] ?? k).join(' or ')}</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-soil-500">
        Signed in as a Herman owner. <a href="/members/logout.php">Sign out</a>
      </p>
    </div>
  );
}
