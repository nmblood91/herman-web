// Browser-side cart. With Shopify configured it is a real Shopify cart whose
// id is kept in localStorage; checkout goes to Shopify's hosted checkout.
// Without Shopify it is a local demo cart so the pages can be built and tried.

import { shopifyConfigured, storefront, type Money } from './shopify';
import fixtures from '../../fixtures/products.json';

const CART_KEY = 'herman:cart:v1';
const EVENT = 'herman:cart';

export interface CartLine {
  id: string;
  quantity: number;
  variantId: string;
  title: string;
  handle: string;
  price: Money;
}

export interface Cart {
  id: string;
  lines: CartLine[];
  totalQuantity: number;
  subtotal: Money;
  checkoutUrl: string | null;
}

const empty = (): Cart => ({
  id: '',
  lines: [],
  totalQuantity: 0,
  subtotal: { amount: '0', currencyCode: 'USD' },
  checkoutUrl: null,
});

function emit(cart: Cart) {
  window.dispatchEvent(new CustomEvent<Cart>(EVENT, { detail: cart }));
}

export function onCartChange(fn: (cart: Cart) => void): () => void {
  const handler = (e: Event) => fn((e as CustomEvent<Cart>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

// ---------- demo mode ----------

function demoLoad(): Cart {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) ?? '') as Cart;
  } catch {
    return empty();
  }
}

function demoSave(lines: CartLine[]): Cart {
  const total = lines.reduce((s, l) => s + Number(l.price.amount) * l.quantity, 0);
  const cart: Cart = {
    id: 'demo',
    lines,
    totalQuantity: lines.reduce((s, l) => s + l.quantity, 0),
    subtotal: { amount: total.toFixed(2), currencyCode: lines[0]?.price.currencyCode ?? 'USD' },
    checkoutUrl: null,
  };
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
}

function demoAdd(variantId: string, quantity: number): Cart {
  const product = fixtures.products.find((p) => p.variantId === variantId);
  if (!product) throw new Error('Unknown product');
  const lines = demoLoad().lines;
  const existing = lines.find((l) => l.variantId === variantId);
  if (existing) existing.quantity += quantity;
  else
    lines.push({
      id: variantId,
      quantity,
      variantId,
      title: product.title,
      handle: product.handle,
      price: product.price,
    });
  return demoSave(lines);
}

// ---------- Shopify ----------

const CART_FIELDS = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost { subtotalAmount { amount currencyCode } }
    lines(first: 50) {
      nodes {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            price { amount currencyCode }
            product { title handle }
          }
        }
      }
    }
  }
`;

interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      merchandise: { id: string; price: Money; product: { title: string; handle: string } };
    }[];
  };
}

function toCart(c: ShopifyCart | null): Cart {
  if (!c) return empty();
  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    totalQuantity: c.totalQuantity,
    subtotal: c.cost.subtotalAmount,
    lines: c.lines.nodes.map((n) => ({
      id: n.id,
      quantity: n.quantity,
      variantId: n.merchandise.id,
      title: n.merchandise.product.title,
      handle: n.merchandise.product.handle,
      price: n.merchandise.price,
    })),
  };
}

type Mutation = { cart: ShopifyCart | null; userErrors: { message: string }[] };

function unwrap(m: Mutation): Cart {
  if (m.userErrors.length) throw new Error(m.userErrors.map((e) => e.message).join('; '));
  const cart = toCart(m.cart);
  localStorage.setItem(CART_KEY, cart.id);
  return cart;
}

async function shopifyLoad(): Promise<Cart> {
  const id = localStorage.getItem(CART_KEY);
  if (!id || !id.startsWith('gid://')) return empty();
  const data = await storefront<{ cart: ShopifyCart | null }>(
    `${CART_FIELDS} query Cart($id: ID!) { cart(id: $id) { ...CartFields } }`,
    { id },
  );
  // A completed or expired cart comes back null: start fresh.
  if (!data.cart) localStorage.removeItem(CART_KEY);
  return toCart(data.cart);
}

// ---------- public API ----------

export async function loadCart(): Promise<Cart> {
  const cart = shopifyConfigured ? await shopifyLoad() : demoLoad();
  emit(cart);
  return cart;
}

export async function addToCart(variantId: string, quantity = 1): Promise<Cart> {
  let cart: Cart;
  if (!shopifyConfigured) {
    cart = demoAdd(variantId, quantity);
  } else {
    const current = await shopifyLoad();
    const lines = [{ merchandiseId: variantId, quantity }];
    if (current.id) {
      const d = await storefront<{ cartLinesAdd: Mutation }>(
        `${CART_FIELDS} mutation Add($cartId: ID!, $lines: [CartLineInput!]!) {
          cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } } }`,
        { cartId: current.id, lines },
      );
      cart = unwrap(d.cartLinesAdd);
    } else {
      const d = await storefront<{ cartCreate: Mutation }>(
        `${CART_FIELDS} mutation Create($lines: [CartLineInput!]!) {
          cartCreate(input: { lines: $lines }) { cart { ...CartFields } userErrors { message } } }`,
        { lines },
      );
      cart = unwrap(d.cartCreate);
    }
  }
  emit(cart);
  return cart;
}

export async function setQuantity(lineId: string, quantity: number): Promise<Cart> {
  let cart: Cart;
  if (!shopifyConfigured) {
    const lines = demoLoad()
      .lines.map((l) => (l.id === lineId ? { ...l, quantity } : l))
      .filter((l) => l.quantity > 0);
    cart = demoSave(lines);
  } else {
    const current = await shopifyLoad();
    if (quantity > 0) {
      const d = await storefront<{ cartLinesUpdate: Mutation }>(
        `${CART_FIELDS} mutation Update($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
          cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } } }`,
        { cartId: current.id, lines: [{ id: lineId, quantity }] },
      );
      cart = unwrap(d.cartLinesUpdate);
    } else {
      const d = await storefront<{ cartLinesRemove: Mutation }>(
        `${CART_FIELDS} mutation Remove($cartId: ID!, $lineIds: [ID!]!) {
          cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ...CartFields } userErrors { message } } }`,
        { cartId: current.id, lineIds: [lineId] },
      );
      cart = unwrap(d.cartLinesRemove);
    }
  }
  emit(cart);
  return cart;
}
