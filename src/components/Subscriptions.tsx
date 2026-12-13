import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Subscription, changeSubscription, fetchSubscriptions } from '../utils/ordersApi';
import { ConfirmButton, ListMessage, quietButton } from './Orders';

/** The customer's repeat deliveries. */
export const Subscriptions: React.FC<{ empty: React.ReactNode }> = ({ empty }) => {
  const { showToast } = useApp();
  const [subscriptions, setSubscriptions] = useState<Subscription[] | null>(null);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setSubscriptions(await fetchSubscriptions());
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const change = async (id: string, action: 'skip' | 'cancel') => {
    setBusyId(id);
    try {
      setSubscriptions(await changeSubscription(id, action));
      showToast(action === 'skip' ? 'Next delivery skipped' : 'Subscription cancelled', 'volt');
    } catch (err) {
      showToast((err as Error).message, 'info');
      await load();
    }
    setBusyId('');
  };

  if (error || !subscriptions) return <ListMessage error={error} onRetry={load} />;
  if (subscriptions.length === 0) return <>{empty}</>;
  return (
    <div className="max-w-3xl space-y-5">
      <p className="text-base text-neutral-600">
        We create a new order every 4 weeks and send it to the address under Details once you've paid the seller on
        WhatsApp.
      </p>
      {subscriptions.map((s) => (
        <article key={s.id} className="border border-neutral-200 rounded-xl p-5 sm:p-6">
          <div className="flex gap-4">
            <img src={s.image} alt="" className="w-16 h-16 rounded-lg object-contain border border-neutral-200 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">{s.name}</h3>
              <p className="text-sm text-neutral-600">
                {[s.flavor, s.size].filter((v) => v !== 'Standard').concat(`Quantity ${s.quantity}`).join(' • ')}
              </p>
              <p className="text-base mt-2">
                Next order on{' '}
                <strong className="font-semibold">
                  {new Date(s.nextAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                </strong>
              </p>
              {s.note && <p className="text-sm font-medium mt-1">{s.note}</p>}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-5">
            <button onClick={() => change(s.id, 'skip')} disabled={busyId === s.id} className={quietButton}>
              Skip next delivery
            </button>
            <ConfirmButton
              label="Cancel subscription"
              confirm="Yes, cancel it"
              disabled={busyId === s.id}
              onConfirm={() => change(s.id, 'cancel')}
            />
          </div>
        </article>
      ))}
    </div>
  );
};
