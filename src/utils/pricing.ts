import { PARTNER_BRANDS, PartnerBrand, brandSells } from '../data/partnerBrands';
import { CartItem, Product } from '../types';

/**
 * Cart prices. The website shows these and the server charges them: scripts/build-catalog.mjs
 * packs this file and the product list for the server, so the two always agree.
 */

const SUBSCRIPTION_PERCENT = 15;
export const FREE_SHIPPING_FROM = 999;
const SHIPPING_FEE = 99;

const STORE_CODES = new Map([
  ['FOREST25', 25],
  ['APEX25', 25],
  ['FORESTVIP', 15],
  ['APEXVIP', 15]
]);

const toPaise = (amount: number) => Math.round(amount * 100) / 100;

/** ₹1,699, or ₹99.50 when there are paise. */
export const rupees = (amount: number) =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const subscriptionPrice = (price: number) => Math.round(price * (1 - SUBSCRIPTION_PERCENT / 100));

export interface Promo {
  code: string;
  percent: number;
  /** Set when the code only covers one brand's products. */
  brand?: PartnerBrand;
}

export function findPromo(input: string): Promo | null {
  const code = input.trim().toUpperCase();
  const brand = PARTNER_BRANDS.find((b) => b.code === code);
  if (code && brand) return { code, percent: brand.discountPercentage, brand };
  const percent = STORE_CODES.get(code);
  return percent ? { code, percent } : null;
}

type PricedItem = Pick<CartItem, 'product' | 'size' | 'quantity' | 'isSubscription'>;

/** Sellers choose whether store offers apply to their products, because they cover the cost. */
const joinsOffers = (product: Product) => !product.shop || product.shop.joinsOffers;

export const canSubscribe = joinsOffers;

export const promoCovers = (promo: Promo, item: Pick<CartItem, 'product'>) =>
  promo.brand ? brandSells(promo.brand, item.product) : joinsOffers(item.product);

export interface PricedLine {
  unitPrice: number;
  /** Before the discount. */
  total: number;
  discount: number;
  /** The delivery fee, carried by the first line. */
  shipping: number;
}

export interface Pricing {
  lines: PricedLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export function priceCart(items: PricedItem[], promo: Promo | null): Pricing {
  const lines = items.map((item): PricedLine => {
    const unitPrice = item.isSubscription ? subscriptionPrice(item.size.price) : item.size.price;
    const total = toPaise(unitPrice * item.quantity);
    const discount = promo && promoCovers(promo, item) ? Math.round((total * promo.percent) / 100) : 0;
    return { unitPrice, total, discount, shipping: 0 };
  });
  const sum = (pick: (line: PricedLine) => number) => toPaise(lines.reduce((acc, line) => acc + pick(line), 0));
  const subtotal = sum((l) => l.total);
  if (lines.length > 0 && subtotal < FREE_SHIPPING_FROM) lines[0].shipping = SHIPPING_FEE;
  const discount = sum((l) => l.discount);
  const shipping = sum((l) => l.shipping);
  return { lines, subtotal, discount, shipping, total: toPaise(subtotal - discount + shipping) };
}
