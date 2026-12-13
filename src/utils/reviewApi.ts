import { apiRequest } from './accountApi';
import { ShopProductInput } from './shopApi';

/** A seller's product, or a change to one, waiting for the store owner. */
export interface ProductReview {
  id: string;
  slug: string;
  shop: { id: string; name: string; whatsapp: string; email: string };
  product: ShopProductInput;
  /** What customers see now, or null if it isn't on the store yet. */
  live: Omit<ShopProductInput, 'stock'> | null;
  changedAt: string;
}

type Reviews = { reviews: ProductReview[] };
const list = (res: Reviews) => res.reviews;

export const fetchReviews = () => apiRequest<Reviews>('GET', '/reviews').then(list);

export const decideReview = (review: ProductReview, decision: 'approve' | 'reject', note = '') =>
  apiRequest<Reviews>('POST', `/reviews/${review.id}`, { decision, note, changedAt: review.changedAt }).then(list);
