import { apiRequest } from './accountApi';

interface OrderCounts {
  /** Orders (one seller's part of each) waiting for the customer to pay. */
  toBePaid: number;
  toSend: number;
  onTheWay: number;
  /** Money confirmed as received, cancelled parts left out. */
  paid: number;
  paid30Days: number;
}

export interface OwnerOverview {
  reviewsWaiting: number;
  sellers: number;
  liveProducts: number;
  customers: number;
  orders: number;
  orders30Days: number;
  /** The store's own products, which the owner sends. */
  own: OrderCounts;
  /** Sellers' products, which each seller sends. */
  sellersOrders: OrderCounts;
  emailReady: boolean;
  emailFrom: string;
  ownerEmail: string;
  whatsapp: string;
}

export interface SellerSummary {
  id: string;
  slug: string;
  name: string;
  location: string;
  logo: string;
  whatsapp: string;
  email: string;
  joinsOffers: boolean;
  createdAt: string;
  products: number;
  live: number;
  waiting: number;
  needsChanges: number;
  orders: number;
  openOrders: number;
  paid: number;
}

export const fetchOverview = () =>
  apiRequest<{ overview: OwnerOverview }>('GET', '/owner/overview').then((r) => r.overview);
export const fetchSellers = () => apiRequest<{ shops: SellerSummary[] }>('GET', '/owner/shops').then((r) => r.shops);
export const sendTestEmail = () => apiRequest<{ sentTo: string }>('POST', '/owner/test-email').then((r) => r.sentTo);
