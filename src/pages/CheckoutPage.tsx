import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { AddressFields, detailsFormValues, toDetails } from '../components/AddressFields';
import { AuthForm } from '../components/AuthForm';
import { OrderCard } from '../components/Orders';
import { Account } from '../utils/accountApi';
import { Order, placeOrder } from '../utils/ordersApi';
import { rupees } from '../utils/pricing';

const primaryButton =
  'h-12 px-6 bg-black hover:bg-neutral-800 text-white text-base font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60';

const newCheckoutId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

export const CheckoutPage: React.FC = () => {
  const { account, accountStatus, retryAccount, shopsStatus, cart, setCurrentView, openAccountTab } = useApp();
  const [order, setOrder] = useState<Order | null>(null);

  if (order && account) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-10 md:py-14 space-y-8">
        <div>
          <h1 className="font-condensed uppercase text-4xl sm:text-5xl">Order placed. One step left</h1>
          <p className="text-base text-neutral-600 mt-3">
            Now pay on WhatsApp. We've typed the message for you, so just send it. Your order goes out once the seller
            confirms your payment.
          </p>
        </div>
        <OrderCard order={order} />
        <div className="flex flex-wrap gap-3">
          <button onClick={() => openAccountTab('orders')} className={primaryButton}>See my orders</button>
          <button
            onClick={() => setCurrentView('catalog')}
            className="h-12 px-6 border border-neutral-300 hover:border-black text-base font-medium rounded-lg cursor-pointer transition-colors"
          >
            Keep shopping
          </button>
        </div>
      </div>
    );
  }

  if (accountStatus === 'error' && !account) {
    return (
      <Message title="We can't open checkout right now">
        <button onClick={retryAccount} className={primaryButton}>Try again</button>
      </Message>
    );
  }
  if (accountStatus === 'loading' || (cart.length === 0 && shopsStatus === 'loading')) {
    return <Message title="Opening checkout…" />;
  }
  if (cart.length === 0) {
    return (
      <Message title="Your cart is empty">
        <button onClick={() => setCurrentView('catalog')} className={primaryButton}>Browse products</button>
      </Message>
    );
  }
  if (!account) return <AuthForm reason="Log in or create an account to place your order. Your cart comes with you." />;
  return <CheckoutForm key={account.id} account={account} onPlaced={setOrder} />;
};

const Message: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-4 text-center">
    <h1 className="text-xl font-semibold">{title}</h1>
    {children}
  </div>
);

const CheckoutForm: React.FC<{ account: Account; onPlaced: (order: Order) => void }> = ({ account, onPlaced }) => {
  const { cart, pricing, promo, clearCart, openCart, refreshShops, retryAccount } = useApp();
  const [values, setValues] = useState(() => detailsFormValues(account));
  const [saveAddress, setSaveAddress] = useState(true);
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const hasSubscription = cart.some((item) => item.isSubscription);
  const items = cart.map((item) => ({
    productId: item.product.id,
    flavorId: item.flavor.id,
    sizeId: item.size.id,
    quantity: item.quantity,
    isSubscription: item.isSubscription
  }));
  const sellers = new Set(cart.map((item) => item.product.shop?.slug)).size;
  // A new id whenever the order itself changes, so only a true repeat counts as the same order
  const contents = JSON.stringify([items, promo?.code]);
  const checkoutId = useMemo(newCheckoutId, [contents]);

  useEffect(() => setError(''), [contents]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      const order = await placeOrder({
        ...toDetails(values),
        checkoutId,
        items,
        promoCode: promo?.code || '',
        expectedTotal: pricing.total,
        saveAddress: saveAddress || hasSubscription
      });
      onPlaced(order);
      clearCart();
      refreshShops();
      retryAccount(); // brings back the saved address
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError((err as Error).message);
      setIsBusy(false);
      refreshShops();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <h1 className="font-condensed uppercase text-4xl sm:text-5xl mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_24rem] gap-8 lg:gap-12 items-start">
        <div className="space-y-5 min-w-0">
          <AddressFields values={values} onChange={setValues} forDelivery />
          <label className="flex items-center gap-3 text-base cursor-pointer">
            <input
              type="checkbox"
              checked={saveAddress || hasSubscription}
              disabled={hasSubscription}
              onChange={(e) => setSaveAddress(e.target.checked)}
              className="w-5 h-5 accent-black"
            />
            {hasSubscription ? 'Save this address for my repeat deliveries' : 'Save this address for next time'}
          </label>

          <h2 className="text-xl font-semibold pt-3">Payment</h2>
          <div className="border border-black rounded-lg p-4">
            <p className="text-base font-semibold">Pay on WhatsApp</p>
            <p className="text-base text-neutral-600">
              After you place the order, tap the WhatsApp button to pay the shop's manager.
              {sellers > 1 && ` Your cart has products from ${sellers} sellers, so you'll pay each one separately.`}
            </p>
          </div>
        </div>

        <section aria-label="Your order" className="border border-neutral-200 rounded-xl p-5 sm:p-6 lg:sticky lg:top-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your order</h2>
            <button type="button" onClick={openCart} className="text-base font-medium underline underline-offset-4 cursor-pointer">
              Edit cart
            </button>
          </div>
          <ul className="divide-y divide-neutral-200 my-2">
            {cart.map((item, i) => (
              <li key={item.id} className="flex gap-3 py-3">
                <img src={item.product.image} alt="" className="w-14 h-14 rounded-lg object-contain border border-neutral-200 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-base font-medium">{item.product.name}</p>
                  <p className="text-sm text-neutral-600">
                    {[item.flavor.name !== 'Standard' && item.flavor.name, `Quantity ${item.quantity}`].filter(Boolean).join(' • ')}
                  </p>
                  {item.isSubscription && (
                    <p className="text-sm text-neutral-600">Subscription, every 4 weeks</p>
                  )}
                </div>
                <p className="text-base font-medium whitespace-nowrap">{rupees(pricing.lines[i].total)}</p>
              </li>
            ))}
          </ul>
          <dl className="space-y-1.5 pt-4 border-t border-neutral-200 text-base">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{rupees(pricing.subtotal)}</dd>
            </div>
            {promo && pricing.discount > 0 && (
              <div className="flex justify-between text-green-700">
                <dt>Discount ({promo.code})</dt>
                <dd>−{rupees(pricing.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{pricing.shipping ? rupees(pricing.shipping) : 'Free'}</dd>
            </div>
            <div className="flex justify-between text-xl font-semibold pt-2">
              <dt>Total</dt>
              <dd>{rupees(pricing.total)}</dd>
            </div>
          </dl>
          {error && <p role="alert" className="text-base font-medium text-error mt-4">{error}</p>}
          <button type="submit" disabled={isBusy} className={`${primaryButton} w-full mt-5`}>
            {isBusy ? 'Placing your order…' : 'Place order'}
          </button>
        </section>
      </form>
    </div>
  );
};
