// Shopify Storefront API, used at build time for products and in the browser
// for the cart. With no domain/token configured, everything falls back to
// fixtures/products.json and the cart runs in demo mode (no checkout).

import fixtures from '../../fixtures/products.json';

export const SHOPIFY_DOMAIN: string = import.meta.env.PUBLIC_SHOPIFY_DOMAIN ?? '';
export const SHOPIFY_TOKEN: string = import.meta.env.PUBLIC_SHOPIFY_STOREFRONT_TOKEN ?? '';
// Storefront API versions are dated quarterly. Bump when Shopify retires this one.
export const API_VERSION = '2026-10';

export const shopifyConfigured = Boolean(SHOPIFY_DOMAIN && SHOPIFY_TOKEN);

export interface Money {
  amount: string;
  currencyCode: string;
}

export interface Product {
  handle: string;
  title: string;
  blurb: string;
  description: string;
  price: Money;
  priceLabel?: string;
  variantId: string;
  availableForSale: boolean;
  guideTrack: string;
  // Set on an add-on: the handle of the kit it is bought alongside.
  addOn?: string;
  // An add-on's note at the top of each guide step it changes, by step slug.
  steps?: Record<string, string>;
  difficulty: string;
  includes: string[];
  kitContents?: string[];
  youProvide: string[];
  imageUrl?: string;
  imageAlt?: string;
  // Show the planter render, with a link to the colour preview (/customize/), in place of the photo.
  colorPreview?: boolean;
}

type Fixture = (typeof fixtures.products)[number];

export async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new Error(`Shopify: ${json.errors.map((e) => e.message).join('; ')}`);
  return json.data as T;
}

const PRODUCT_QUERY = /* GraphQL */ `
  query Product($handle: String!) {
    product(handle: $handle) {
      title
      availableForSale
      featuredImage { url altText }
      variants(first: 1) { nodes { id price { amount currencyCode } } }
    }
  }
`;

interface ShopifyProduct {
  product: null | {
    title: string;
    availableForSale: boolean;
    featuredImage: null | { url: string; altText: string | null };
    variants: { nodes: { id: string; price: Money }[] };
  };
}

function fromFixture(f: Fixture): Product {
  return { ...f } as Product;
}

// The site's copy (what's included, what you provide) lives in the fixture;
// Shopify supplies what changes in the store: price, stock, variant id, image.
export async function getProducts(): Promise<Product[]> {
  const base = fixtures.products.map(fromFixture);
  if (!shopifyConfigured) return base;
  return Promise.all(
    base.map(async (p) => {
      const data = await storefront<ShopifyProduct>(PRODUCT_QUERY, { handle: p.handle });
      const live = data.product;
      if (!live) {
        console.warn(`[shopify] no product with handle "${p.handle}"; using fixture data`);
        return p;
      }
      const variant = live.variants.nodes[0];
      return {
        ...p,
        title: live.title,
        availableForSale: live.availableForSale,
        price: variant?.price ?? p.price,
        priceLabel: undefined,
        variantId: variant?.id ?? p.variantId,
        imageUrl: live.featuredImage?.url,
        imageAlt: live.featuredImage?.altText ?? live.title,
      };
    }),
  );
}

// The add-ons that change a guide step, with their note for it. Read from the
// fixture, not Shopify: this is site copy, and step pages build without a
// network call each.
export function addOnNotesFor(step: string): { handle: string; title: string; note: string }[] {
  return (fixtures.products as Fixture[]).flatMap((f) => {
    const note = (f as { steps?: Record<string, string> }).steps?.[step];
    return note ? [{ handle: f.handle, title: f.title, note }] : [];
  });
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.handle === handle);
}

export function formatMoney(m: Money): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: m.currencyCode }).format(
    Number(m.amount),
  );
}

export function priceText(p: Product): string {
  return p.priceLabel ?? formatMoney(p.price);
}

// Shopify's hosted customer accounts: sign-in, orders, addresses.
export const accountUrl = SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/account` : '';
