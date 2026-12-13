import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Order,
  OrderItem,
  OrderManager,
  OrderChange,
  OrderStatus,
  amountDue,
  cancelOrder,
  fetchMyOrders,
  fetchSettings,
  groupBySeller,
  paymentLink,
  saveSettings
} from '../utils/ordersApi';
import { rupees } from '../utils/pricing';
import { toWhatsApp, whatsAppLink } from '../utils/whatsapp';
import { Field, inputClass } from './ProductEditor';

const STATUS: Record<OrderStatus, { label: string; className: string }> = {
  placed: { label: 'Order placed', className: 'bg-lime-100 text-black' },
  shipped: { label: 'On the way', className: 'bg-black text-white' },
  delivered: { label: 'Delivered', className: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', className: 'bg-neutral-200 text-neutral-700' }
};

const primaryButton =
  'h-11 px-5 bg-black hover:bg-neutral-800 text-white text-sm font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60';
export const quietButton =
  'h-11 px-5 bg-white border border-neutral-300 hover:border-black text-black text-sm font-medium rounded-lg cursor-pointer transition-colors disabled:opacity-60';

const placedOn = (order: Order) =>
  new Date(order.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

const isOpen = (order: Order) => order.items.some((i) => i.status === 'placed' || i.status === 'shipped');

/** Where one seller's part of an order stands. */
const StatusTag: React.FC<{ item: OrderItem }> = ({ item: { status, isPaid } }) => (
  <span className={`shrink-0 px-2.5 py-1 rounded-md text-sm font-medium ${STATUS[status].className}`}>
    {status === 'placed' ? (isPaid ? 'Paid, getting ready' : 'Waiting for payment') : STATUS[status].label}
  </span>
);

const whatsAppButton =
  'inline-flex items-center justify-center min-h-11 px-5 py-2.5 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold rounded-lg transition-colors';

/** How the customer pays one seller. */
const PaySeller: React.FC<{ order: Order; items: OrderItem[] }> = ({ order, items }) => {
  const { status, isPaid, whatsapp, shopName } = items[0];
  if (status === 'cancelled') {
    return isPaid && whatsapp ? (
      <p className="text-base pb-4">
        You paid for this.{' '}
        <a
          href={whatsAppLink(whatsapp, `Hi, my order ${order.id} was cancelled. Please refund ${rupees(paidAmount(items))}.`)}
          target="_blank"
          rel="noreferrer"
          className="font-semibold underline underline-offset-4"
        >
          Ask for your refund on WhatsApp
        </a>
      </p>
    ) : null;
  }
  if (isPaid) return null;
  const link = paymentLink(order, items);
  return link ? (
    <a href={link} target="_blank" rel="noreferrer" className={`${whatsAppButton} w-full sm:w-auto mb-4`}>
      Pay {rupees(amountDue(items))} on WhatsApp
    </a>
  ) : (
    <p className="text-base pb-4">
      {shopName || 'The Protein Forest'} will message you on {order.phone} to arrange payment of{' '}
      {rupees(amountDue(items))}.
    </p>
  );
};

/** What was paid for items that were cancelled afterwards. */
const paidAmount = (items: OrderItem[]) => amountDue(items.map((i) => ({ ...i, status: 'placed' })));

const ItemRow: React.FC<{ item: OrderItem }> = ({ item }) => (
  <li className="flex gap-3 py-3">
    <img src={item.image} alt="" className="w-14 h-14 rounded-lg object-contain border border-neutral-200 shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="text-base font-medium">{item.name}</p>
      <p className="text-sm text-neutral-600">
        {[item.flavor !== 'Standard' && item.flavor, item.size !== 'Standard' && item.size, `Quantity ${item.quantity}`]
          .filter(Boolean)
          .join(' • ')}
      </p>
      {item.isSubscription && <p className="text-sm text-neutral-600">Subscription, every 4 weeks</p>}
    </div>
    <p className="text-base font-medium whitespace-nowrap">{rupees(item.quantity * item.unitPrice)}</p>
  </li>
);

const AddressText: React.FC<{ order: Order }> = ({ order }) => {
  const { line1, line2, city, state, pincode } = order.address;
  return (
    <p className="text-base break-words">
      {order.name}
      <br />
      {[line1, line2, city].filter(Boolean).join(', ')}, {state} {pincode}
      <br />
      {order.phone}
    </p>
  );
};

/** One order as the customer sees it. */
export const OrderCard: React.FC<{ order: Order; children?: React.ReactNode }> = ({ order, children }) => {
  const kept = order.items.filter((i) => i.status !== 'cancelled');
  const sum = (pick: (i: OrderItem) => number) => kept.reduce((acc, i) => acc + pick(i), 0);
  const discount = sum((i) => i.discount);
  const shipping = sum((i) => i.shipping);

  return (
    <article className="border border-neutral-200 rounded-xl p-5 sm:p-6">
      <header className="pb-4 border-b border-neutral-200">
        <h3 className="text-xl font-semibold">Order {order.id}</h3>
        <p className="text-sm text-neutral-600 mt-0.5">Placed {placedOn(order)}</p>
      </header>

      {groupBySeller(order.items).map((items) => (
        <section key={items[0].shopId || 'store'} className="pt-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-neutral-600 min-w-0 truncate">
              Sold by {items[0].shopName || 'The Protein Forest'}
            </p>
            <StatusTag item={items[0]} />
          </div>
          <ul className="divide-y divide-neutral-200">
            {items.map((item) => <ItemRow key={item.position} item={item} />)}
          </ul>
          <PaySeller order={order} items={items} />
        </section>
      ))}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-neutral-200">
        <div>
          <p className="text-sm text-neutral-600 mb-1">Deliver to</p>
          <AddressText order={order} />
        </div>
        {kept.length > 0 && (
          <dl className="text-base space-y-1">
            {discount > 0 && (
              <div className="flex justify-between text-green-700">
                <dt>Discount {order.promoCode && `(${order.promoCode})`}</dt>
                <dd>−{rupees(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{shipping ? rupees(shipping) : 'Free'}</dd>
            </div>
            <div className="flex justify-between font-semibold text-lg">
              <dt>Total</dt>
              <dd>{rupees(amountDue(kept))}</dd>
            </div>
          </dl>
        )}
      </div>
      {children}
    </article>
  );
};

/** Loads a list of orders and keeps it up to date with each change. */
function useOrders(load: () => Promise<Order[]>) {
  const { showToast } = useApp();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const reload = useCallback(async () => {
    setError('');
    try {
      setOrders(await load());
    } catch (err) {
      setError((err as Error).message);
    }
  }, [load]);

  useEffect(() => {
    reload();
  }, [reload]);

  const change = async (id: string, request: () => Promise<Order[]>, message: string) => {
    setBusyId(id);
    try {
      setOrders(await request());
      showToast(message, 'volt');
    } catch (err) {
      showToast((err as Error).message, 'info');
      await reload();
    }
    setBusyId('');
  };

  return { orders, error, reload, change, busyId };
}

export const ListMessage: React.FC<{ error: string; onRetry: () => void }> = ({ error, onRetry }) =>
  error ? (
    <div className="py-12 text-center space-y-4">
      <p role="alert" className="text-base font-medium">{error}</p>
      <button onClick={onRetry} className={primaryButton}>Try again</button>
    </div>
  ) : (
    <p className="py-12 text-center text-base text-neutral-600">Loading orders…</p>
  );

/** A button that asks once more before doing something that can't be undone. */
export const ConfirmButton: React.FC<{ label: string; confirm: string; disabled: boolean; onConfirm: () => void }> = ({
  label,
  confirm,
  disabled,
  onConfirm
}) => {
  const [isAsking, setIsAsking] = useState(false);
  if (!isAsking) {
    return <button onClick={() => setIsAsking(true)} disabled={disabled} className={quietButton}>{label}</button>;
  }
  return (
    <>
      <button onClick={onConfirm} disabled={disabled} className="h-11 px-5 bg-error text-white text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60">
        {confirm}
      </button>
      <button onClick={() => setIsAsking(false)} disabled={disabled} className={quietButton}>Keep it</button>
    </>
  );
};

/** The customer's own orders. */
export const MyOrders: React.FC<{ empty: React.ReactNode }> = ({ empty }) => {
  const { refreshShops } = useApp();
  const { orders, error, reload, change, busyId } = useOrders(fetchMyOrders);

  if (error || !orders) return <ListMessage error={error} onRetry={reload} />;
  if (orders.length === 0) return <>{empty}</>;
  return (
    <div className="max-w-3xl space-y-5">
      {orders.map((order) => {
        const canCancel =
          order.items.some((i) => i.status === 'placed') &&
          order.items.every((i) => (i.status === 'placed' && !i.isPaid) || i.status === 'cancelled');
        return (
          <OrderCard key={order.id} order={order}>
            {canCancel && (
              <div className="flex flex-wrap gap-3 pt-5">
                <ConfirmButton
                  label="Cancel order"
                  confirm="Yes, cancel it"
                  disabled={busyId === order.id}
                  onConfirm={async () => {
                    await change(order.id, () => cancelOrder(order.id), 'Order cancelled');
                    refreshShops();
                  }}
                />
              </div>
            )}
          </OrderCard>
        );
      })}
    </div>
  );
};

/** Orders to pack and deliver, for the store owner or one seller. */
export const ManageOrders: React.FC<{ manager: OrderManager; onChange?: () => void }> = ({ manager, onChange }) => {
  const { orders, error, reload, change, busyId } = useOrders(manager.load);
  const [showAll, setShowAll] = useState(false);

  if (error || !orders) return <ListMessage error={error} onRetry={reload} />;

  const open = orders.filter(isOpen);
  const shown = showAll ? orders : open;
  const delivered = orders.flatMap((o) => o.items).filter((i) => i.status === 'delivered');
  const stats = [
    { label: 'Waiting for payment', value: open.filter((o) => o.items.some((i) => i.status === 'placed' && !i.isPaid)).length },
    { label: 'To pack', value: open.filter((o) => o.items.some((i) => i.status === 'placed' && i.isPaid)).length },
    { label: 'On the way', value: open.filter((o) => o.items.some((i) => i.status === 'shipped')).length },
    { label: 'Delivered sales', value: rupees(amountDue(delivered)) }
  ];

  const move = async (order: Order, items: OrderItem[], next: OrderChange, message: string) => {
    await change(order.id, () => manager.update(order.id, items[0].shopId, next), message);
    onChange?.();
  };

  return (
    <div className="space-y-5">
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 border border-neutral-200 rounded-xl p-5 bg-white">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-sm text-neutral-600">{s.label}</dt>
            <dd className="text-2xl font-semibold">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-3">
        <button onClick={() => setShowAll(false)} aria-pressed={!showAll} className={showAll ? quietButton : primaryButton}>
          Open ({open.length})
        </button>
        <button onClick={() => setShowAll(true)} aria-pressed={showAll} className={showAll ? primaryButton : quietButton}>
          All ({orders.length})
        </button>
        <button onClick={reload} className={`${quietButton} ml-auto`}>Refresh</button>
      </div>

      {shown.length === 0 && (
        <p className="border border-neutral-200 rounded-xl py-12 px-4 text-center text-base text-neutral-600 bg-white">
          {showAll ? 'No orders yet.' : 'Nothing to pack or deliver right now.'}
        </p>
      )}

      {shown.map((order) => (
        <article key={order.id} className="border border-neutral-200 rounded-xl p-5 sm:p-6 bg-white">
          <header className="flex flex-col sm:flex-row sm:justify-between gap-4 pb-4 border-b border-neutral-200">
            <div>
              <h3 className="text-xl font-semibold">Order {order.id}</h3>
              <p className="text-sm text-neutral-600 mt-0.5">Placed {placedOn(order)}</p>
            </div>
            <div className="sm:text-right min-w-0">
              <AddressText order={order} />
              {order.email && <p className="text-sm text-neutral-600 break-words">{order.email}</p>}
            </div>
          </header>

          {groupBySeller(order.items).map((items) => {
            const { status, shopId, shopName, isPaid } = items[0];
            const customerNumber = toWhatsApp(order.phone);
            const isBusy = busyId === order.id;
            return (
              <section key={shopId || 'store'} className="pt-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-neutral-600 min-w-0 truncate">
                    Sold by {shopName || 'The Protein Forest'}
                  </p>
                  <StatusTag item={items[0]} />
                </div>
                <ul className="divide-y divide-neutral-200">
                  {items.map((item) => <ItemRow key={item.position} item={item} />)}
                </ul>
                {status === 'cancelled' && isPaid && (
                  <p className="text-base font-semibold pt-2">
                    The customer had already paid. Refund {rupees(paidAmount(items))}.
                  </p>
                )}
                {(status === 'placed' || status === 'shipped') && (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <p className="text-base font-semibold mr-auto">
                      {rupees(amountDue(items))} {isPaid ? 'paid' : 'to be paid on WhatsApp'}
                    </p>
                    {customerNumber && (
                      <a
                        href={whatsAppLink(customerNumber, `Hi ${order.name}, this is about your order ${order.id} from ${shopName || 'The Protein Forest'}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className={`${quietButton} inline-flex items-center`}
                      >
                        Message customer
                      </a>
                    )}
                    {!isPaid && (
                      <button onClick={() => move(order, items, 'paid', 'Marked as paid')} disabled={isBusy} className={primaryButton}>
                        Mark as paid
                      </button>
                    )}
                    {status === 'placed' && !isPaid ? null : status === 'placed' ? (
                      <button onClick={() => move(order, items, 'shipped', 'Marked as sent')} disabled={isBusy} className={primaryButton}>
                        Mark as sent
                      </button>
                    ) : (
                      <button onClick={() => move(order, items, 'delivered', 'Marked as delivered')} disabled={isBusy} className={primaryButton}>
                        Mark as delivered
                      </button>
                    )}
                    <ConfirmButton
                      label="Cancel"
                      confirm="Yes, cancel it"
                      disabled={isBusy}
                      onConfirm={() => move(order, items, 'cancelled', 'Order cancelled')}
                    />
                  </div>
                )}
              </section>
            );
          })}
        </article>
      ))}
    </div>
  );
};

/** The WhatsApp number customers pay for the store's own products. */
export const StoreNumber: React.FC = () => {
  const { showToast } = useApp();
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(true);

  useEffect(() => {
    fetchSettings()
      .then((settings) => setValue(settings.whatsapp))
      .catch((err) => setError((err as Error).message))
      .finally(() => setIsBusy(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      setValue((await saveSettings(value)).whatsapp);
      showToast('WhatsApp number saved', 'volt');
    } catch (err) {
      setError((err as Error).message);
    }
    setIsBusy(false);
  };

  return (
    <form onSubmit={handleSubmit} className="border border-neutral-200 rounded-xl p-5 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-end gap-3 max-w-xl">
        <Field label="Your WhatsApp number" hint="where customers pay for the store's own products" className="flex-1">
          <input required type="tel" maxLength={25} value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} />
        </Field>
        <button type="submit" disabled={isBusy} className={primaryButton}>Save number</button>
      </div>
      {error && <p role="alert" className="text-sm font-medium text-error mt-3">{error}</p>}
    </form>
  );
};
