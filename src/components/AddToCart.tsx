import { useState } from 'react';
import { addToCart } from '../lib/cart';

interface Props {
  variantId: string;
  available: boolean;
  // True when there's no Shopify store yet and this is a dev build:
  // the cart runs locally so the pages can be tried.
  demo: boolean;
  supportEmail: string;
  title: string;
}

export default function AddToCart({ variantId, available, demo, supportEmail, title }: Props) {
  const [state, setState] = useState<'idle' | 'busy' | 'added' | 'error'>('idle');
  const [error, setError] = useState('');

  if (!available && !demo) {
    const subject = encodeURIComponent(`Tell me when ${title} is available`);
    return (
      <div className="space-y-2">
        <button className="btn btn-primary w-full sm:w-auto" disabled>
          Coming soon
        </button>
        <p className="text-sm text-soil-700">
          Want to hear when it's ready?{' '}
          <a href={`mailto:${supportEmail}?subject=${subject}`}>Email us</a> and we'll let you know.
        </p>
      </div>
    );
  }

  async function add() {
    setState('busy');
    try {
      await addToCart(variantId);
      setState('added');
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setState('error');
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-primary" onClick={add} disabled={state === 'busy'}>
          {state === 'busy' ? 'Adding…' : 'Add to cart'}
        </button>
        {state === 'added' && (
          <a href="/cart/" className="font-semibold">
            Added. View cart →
          </a>
        )}
      </div>
      {demo && <p className="text-xs text-soil-500">Demo cart: no store connected, checkout is off.</p>}
      {state === 'error' && (
        <p role="alert" className="text-sm text-red-700">
          Couldn't add that to the cart: {error}
        </p>
      )}
    </div>
  );
}
