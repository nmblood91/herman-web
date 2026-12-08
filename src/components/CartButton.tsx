import { useEffect, useState } from 'react';
import { loadCart, onCartChange } from '../lib/cart';

export default function CartButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const off = onCartChange((c) => setCount(c.totalQuantity));
    loadCart().catch(() => {});
    return off;
  }, []);

  return (
    <a href="/cart/" className="relative inline-flex items-center gap-1 text-soil-900 hover:text-leaf-700">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="20" r="1.3" />
        <circle cx="17" cy="20" r="1.3" />
      </svg>
      <span className="sr-only">Cart, {count} items</span>
      {count > 0 && (
        <span aria-hidden="true" className="absolute -right-2 -top-1.5 rounded-full bg-leaf-700 px-1.5 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </a>
  );
}
