import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { rupees } from '../utils/pricing';
import { ProductReview, decideReview, fetchReviews } from '../utils/reviewApi';
import { SHOP_CATEGORIES, ShopProductInput } from '../utils/shopApi';
import { whatsAppLink } from '../utils/whatsapp';
import { Field, inputClass } from './ProductEditor';
import { quietButton } from './Orders';

const primaryButton =
  'h-11 px-5 bg-black hover:bg-neutral-800 text-white text-sm font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60';

type Details = Omit<ShopProductInput, 'stock'>;

const grams = (value: number | null) => (value === null ? 'Not given' : `${value}g`);

/** Each line the owner checks, in the words customers see. */
const ROWS: { label: string; show: (p: Details) => string }[] = [
  { label: 'Name', show: (p) => p.name },
  { label: 'Category', show: (p) => SHOP_CATEGORIES.find((c) => c.id === p.category)?.label || p.category },
  { label: 'Price', show: (p) => rupees(p.price) },
  { label: 'MRP', show: (p) => (p.originalPrice ? rupees(p.originalPrice) : 'Not given') },
  { label: 'Pack size', show: (p) => p.size || 'Not given' },
  { label: 'Flavours', show: (p) => p.flavors.join(', ') || 'None' },
  { label: 'Protein', show: (p) => grams(p.protein) },
  { label: 'Sugar', show: (p) => grams(p.sugar) },
  { label: 'Calories', show: (p) => (p.calories === null ? 'Not given' : String(p.calories)) },
  { label: 'Description', show: (p) => p.description || 'None' }
];

const Photos: React.FC<{ images: string[]; name: string }> = ({ images, name }) => (
  <div className="flex gap-2 overflow-x-auto no-scrollbar">
    {images.map((src, i) => (
      <a key={src} href={src} target="_blank" rel="noreferrer" className="shrink-0" title="Open full size">
        <img
          src={src}
          alt={`${name}, photo ${i + 1}`}
          className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg border border-neutral-200 bg-white"
        />
      </a>
    ))}
  </div>
);

const ReviewCard: React.FC<{
  review: ProductReview;
  isBusy: boolean;
  onDecide: (decision: 'approve' | 'reject', note?: string) => void;
}> = ({ review, isBusy, onDecide }) => {
  const { product, live, shop } = review;
  const [isAsking, setIsAsking] = useState(false);
  const [note, setNote] = useState('');
  const photosChanged = !!live && live.images.join() !== product.images.join();

  return (
    <article className="border border-neutral-200 rounded-xl p-4 sm:p-5 bg-white space-y-4">
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold break-words">{product.name}</h2>
          <p className="text-sm text-neutral-600 mt-0.5">
            From {shop.name} •{' '}
            {new Date(review.changedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
        </div>
        <span className="shrink-0 self-start px-2.5 py-1 rounded-md text-sm font-medium bg-lime-100 text-black">
          {live ? 'Changes to a live product' : 'New product'}
        </span>
      </header>

      {live && (
        <p className="text-sm text-neutral-700">
          Customers keep seeing the current version until you approve. Changed lines are marked.
        </p>
      )}
      {product.status === 'hidden' && (
        <p className="text-sm text-neutral-700">The seller has hidden this product, so it won't show even once approved.</p>
      )}

      <div className="space-y-2">
        <p className="text-sm font-medium">
          Photos{photosChanged && <span className="ml-2 text-xs font-semibold uppercase text-green-800">Changed</span>}
        </p>
        <Photos images={product.images} name={product.name} />
        {photosChanged && (
          <details className="text-sm">
            <summary className="cursor-pointer text-neutral-600 hover:text-black">See the current photos</summary>
            <div className="mt-2">
              <Photos images={live.images} name={live.name} />
            </div>
          </details>
        )}
      </div>

      <dl className="divide-y divide-neutral-100 border-y border-neutral-100">
        {ROWS.map(({ label, show }) => {
          const now = show(product);
          const before = live ? show(live) : null;
          const changed = before !== null && before !== now;
          return (
            <div key={label} className="py-2.5 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-3 text-sm">
              <dt className="text-neutral-600">
                {label}
                {changed && <span className="block text-xs font-semibold uppercase text-green-800">Changed</span>}
              </dt>
              <dd className="min-w-0 break-words whitespace-pre-line">
                {now}
                {changed && <span className="block text-neutral-500 mt-1">Was: {before}</span>}
              </dd>
            </div>
          );
        })}
        <div className="py-2.5 grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-3 text-sm">
          <dt className="text-neutral-600">In stock</dt>
          <dd>{product.stock}</dd>
        </div>
      </dl>

      {isAsking ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onDecide('reject', note);
          }}
          className="space-y-3"
        >
          <Field label="What should the seller change?" hint="they'll see this in their shop">
            <textarea
              required
              autoFocus
              rows={3}
              maxLength={1000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={inputClass}
            />
          </Field>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={isBusy || !note.trim()} className={primaryButton}>Send to seller</button>
            <button type="button" onClick={() => setIsAsking(false)} disabled={isBusy} className={quietButton}>
              Back
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button onClick={() => onDecide('approve')} disabled={isBusy} className={primaryButton}>
            {live ? 'Approve changes' : 'Approve and put on store'}
          </button>
          <button onClick={() => setIsAsking(true)} disabled={isBusy} className={quietButton}>Ask for changes</button>
          {shop.whatsapp && (
            <a
              href={whatsAppLink(shop.whatsapp, `Hi, about "${product.name}" on The Protein Forest: `)}
              target="_blank"
              rel="noreferrer"
              className={`${quietButton} inline-flex items-center`}
            >
              Message seller
            </a>
          )}
        </div>
      )}
    </article>
  );
};

/** The store owner's list of sellers' products waiting for approval. */
export const ProductReviews: React.FC<{ onChange?: () => void }> = ({ onChange }) => {
  const { showToast } = useApp();
  const [reviews, setReviews] = useState<ProductReview[] | null>(null);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const reload = useCallback(async () => {
    setError('');
    try {
      setReviews(await fetchReviews());
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const decide = async (review: ProductReview, decision: 'approve' | 'reject', note?: string) => {
    setBusyId(review.id);
    try {
      setReviews(await decideReview(review, decision, note));
      showToast(decision === 'approve' ? `${review.product.name} is approved` : 'Sent to the seller', 'volt');
      if (decision === 'approve') onChange?.();
    } catch (err) {
      showToast((err as Error).message, 'info');
      await reload();
    }
    setBusyId('');
  };

  if (!reviews) {
    return error ? (
      <div className="py-12 text-center space-y-4">
        <p role="alert" className="text-base font-medium">{error}</p>
        <button onClick={reload} className={primaryButton}>Try again</button>
      </div>
    ) : (
      <p className="py-12 text-center text-base text-neutral-600">Loading products…</p>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-base text-neutral-700">
          Sellers' new products, and changes to them, only go on the store once you approve them.
        </p>
        <button onClick={reload} className={`${quietButton} self-start shrink-0`}>Refresh</button>
      </div>
      {reviews.length === 0 ? (
        <div className="border border-neutral-200 rounded-xl px-4 py-16 text-center">
          <h2 className="text-xl font-semibold">Nothing to review</h2>
          <p className="text-base text-neutral-600 mt-1">New products from sellers will show up here.</p>
        </div>
      ) : (
        reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            isBusy={busyId === review.id}
            onDecide={(decision, note) => decide(review, decision, note)}
          />
        ))
      )}
    </div>
  );
};
