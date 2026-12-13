import { AccountDetails, Address, CartLine, apiRequest } from './accountApi';

import { rupees } from './pricing';
import { whatsAppLink } from './whatsapp';

export type OrderStatus = 'placed' | 'shipped' | 'delivered' | 'cancelled';
export type OrderChange = 'paid' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  position: number;
  /** The seller, or null for the store's own products. */
  shopId: string | null;
  shopName: string | null;
  productId: string;
  name: string;
  flavor: string;
  size: string;
  image: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  shipping: number;
  isSubscription: boolean;
  status: OrderStatus;
  isPaid: boolean;
  /** Where to pay for this item, or '' when the seller has no number yet. */
  whatsapp: string;
}

export interface Order {
  id: string;
  createdAt: string;
  name: string;
  /** Not sent to sellers. */
  email?: string;
  phone: string;
  address: Address;
  promoCode: string;
  items: OrderItem[];
}

export interface NewOrder extends AccountDetails {
  /** Stays the same when one order is sent twice, so it is only placed once. */
  checkoutId: string;
  items: CartLine[];
  promoCode: string;
  expectedTotal: number;
  saveAddress: boolean;
}

type Orders = { orders: Order[] };
const list = (res: Orders) => res.orders;

export const placeOrder = (order: NewOrder) =>
  apiRequest<{ order: Order }>('POST', '/orders', order).then((res) => res.order);
export const fetchMyOrders = () => apiRequest<Orders>('GET', '/orders').then(list);
export const cancelOrder = (id: string) => apiRequest<Orders>('POST', `/orders/${id}/cancel`).then(list);

export interface Subscription {
  id: string;
  productId: string;
  name: string;
  flavor: string;
  size: string;
  image: string;
  quantity: number;
  nextAt: string;
  /** Why the last delivery didn't go ahead, if it didn't. */
  note: string;
}

type Subscriptions = { subscriptions: Subscription[] };
export const fetchSubscriptions = () =>
  apiRequest<Subscriptions>('GET', '/subscriptions').then((res) => res.subscriptions);
export const changeSubscription = (id: string, action: 'skip' | 'cancel') =>
  apiRequest<Subscriptions>('POST', `/subscriptions/${id}/${action}`).then((res) => res.subscriptions);

/** The store's own WhatsApp number, set by the owner. */
type Settings = { settings: { whatsapp: string } };
export const fetchSettings = () => apiRequest<Settings>('GET', '/orders/settings').then((res) => res.settings);
export const saveSettings = (whatsapp: string) =>
  apiRequest<Settings>('PUT', '/orders/settings', { whatsapp }).then((res) => res.settings);

/** Who is looking after orders: the store owner, or a seller with their shop's access key. */
export interface OrderManager {
  load: () => Promise<Order[]>;
  update: (orderId: string, shopId: string | null, change: OrderChange) => Promise<Order[]>;
}

export const ownerOrders: OrderManager = {
  load: () => apiRequest<Orders>('GET', '/orders/all').then(list),
  update: (id, shopId, change) => apiRequest<Orders>('PATCH', `/orders/${id}`, { shopId, change }).then(list)
};

export const sellerOrders = (shopKey: string): OrderManager => {
  const path = `/shops/${encodeURIComponent(shopKey.split('.')[0])}/orders`;
  const headers = { Authorization: `Bearer ${shopKey}` };
  return {
    load: () => apiRequest<Orders>('GET', path, undefined, { headers }).then(list),
    update: (id, _shopId, change) => apiRequest<Orders>('PATCH', `${path}/${id}`, { change }, { headers }).then(list)
  };
};

/** What the customer pays for an item after any discount, with the delivery fee it carries. */
export const amountDue = (items: OrderItem[]) =>
  items
    .filter((i) => i.status !== 'cancelled')
    .reduce((sum, i) => sum + i.quantity * i.unitPrice - i.discount + i.shipping, 0);

/** The parts of an order that are sent separately: one for each seller. */
export function groupBySeller(items: OrderItem[]): OrderItem[][] {
  const groups = new Map<string | null, OrderItem[]>();
  for (const item of items) groups.set(item.shopId, [...(groups.get(item.shopId) || []), item]);
  return [...groups.values()];
}

/** Opens a chat with the seller, with the order and amount typed in. '' when they have no number yet. */
export function paymentLink(order: Pick<Order, 'id'>, items: OrderItem[]): string {
  const { whatsapp } = items[0];
  if (!whatsapp) return '';
  const lines = items.map((i) => `${i.quantity} x ${i.name}`);
  return whatsAppLink(
    whatsapp,
    [`Hi, I'd like to pay for my order ${order.id}.`, ...lines, `Amount: ${rupees(amountDue(items))}`].join('\n')
  );
}
