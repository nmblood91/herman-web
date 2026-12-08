import { useEffect, useState } from 'react';
import { loadCart, onCartChange, setQuantity, type Cart } from '../lib/cart';
import { formatMoney } from '../lib/shopify';

export default function CartView() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const off = onCartChange(setCart);
    loadCart().catch((e) => setError(String(e)));
    return off;
  }, []);

  async function change(lineId: string, quantity: number) {
    setBusy(true);
    try {
      await setQuantity(lineId, quantity);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  if (error) return <p role="alert" className="text-red-700">Couldn't load the cart: {error}</p>;
  if (!cart) return <p className="text-soil-500">Loading cart…</p>;
  if (cart.lines.length === 0)
    return (
      <div className="space-y-4">
        <p>Your cart is empty.</p>
        <a className="btn btn-primary" href="/shop/">
          Go to the shop
        </a>
      </div>
    );

  return (
    <div className="space-y-6">
      <ul className="divide-y divide-soil-100 rounded-2xl border border-soil-100 bg-white">
        {cart.lines.map((line) => (
          <li key={line.id} className="flex flex-wrap items-center gap-4 p-4">
            <a href={`/shop/${line.handle}/`} className="flex-1 font-semibold">
              {line.title}
            </a>
            <label className="flex items-center gap-2 text-sm">
              Qty
              <input
                type="number"
                min={0}
                max={10}
                value={line.quantity}
                disabled={busy}
                onChange={(e) => change(line.id, Math.max(0, Number(e.target.value) || 0))}
                className="w-16 rounded-md border border-soil-300 px-2 py-1"
              />
            </label>
            <span className="w-24 text-right">{formatMoney(line.price)}</span>
            <button className="text-sm text-soil-500 underline" disabled={busy} onClick={() => change(line.id, 0)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg">
          Subtotal <strong>{formatMoney(cart.subtotal)}</strong>
          <span className="block text-sm text-soil-500">Shipping and tax are worked out at checkout.</span>
        </p>
        {cart.checkoutUrl ? (
          <a className="btn btn-primary" href={cart.checkoutUrl}>
            Check out
          </a>
        ) : (
          <button className="btn btn-primary" disabled title="No store connected">
            Checkout is off in demo mode
          </button>
        )}
      </div>
    </div>
  );
}
