import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { AuthForm } from '../components/AuthForm';
import { ManageOrders, StoreNumber } from '../components/Orders';
import { ProductReviews } from '../components/ProductReviews';
import { ownerOrders } from '../utils/ordersApi';
import { OwnerOverview, SellerSummary, fetchOverview, fetchSellers, sendTestEmail } from '../utils/ownerApi';
import { rupees } from '../utils/pricing';
import { whatsAppLink } from '../utils/whatsapp';

type Tab = 'overview' | 'reviews' | 'orders' | 'sellers' | 'settings';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: 'speed' },
  { id: 'reviews', label: 'Product reviews', icon: 'fact_check' },
  { id: 'orders', label: 'Orders', icon: 'local_shipping' },
  { id: 'sellers', label: 'Sellers', icon: 'storefront' },
  { id: 'settings', label: 'Settings', icon: 'settings' }
];

const primaryButton =
  'h-11 px-5 bg-black hover:bg-neutral-800 text-white text-sm font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60 inline-flex items-center justify-center';
const quietButton =
  'h-11 px-5 bg-white border border-neutral-300 hover:border-black text-black text-sm font-medium rounded-lg cursor-pointer transition-colors disabled:opacity-60 inline-flex items-center justify-center';
const panel = 'bg-white rounded-xl border border-neutral-200';

export const OwnerDashboardPage: React.FC = () => {
  const { account, accountStatus, retryAccount, setCurrentView } = useApp();

  if (accountStatus === 'loading') {
    return <p className="min-h-[70vh] flex items-center justify-center text-base text-neutral-600">Opening your dashboard…</p>;
  }
  if (accountStatus === 'error') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 p-4 text-center">
        <p role="alert" className="text-base font-medium">We can't open accounts right now. Please try again.</p>
        <button onClick={retryAccount} className={primaryButton}>Try again</button>
      </div>
    );
  }
  if (!account) return <AuthForm />;
  if (!account.isOwner) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 p-4 text-center">
        <h1 className="font-condensed uppercase text-3xl">Owner dashboard</h1>
        <p className="text-base text-neutral-600 max-w-md">This page is only for the store owner.</p>
        <button onClick={() => setCurrentView('account')} className={primaryButton}>Go to my account</button>
      </div>
    );
  }
  return <Dashboard key={account.id} />;
};

const Dashboard: React.FC = () => {
  const { account, refreshShops } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [overview, setOverview] = useState<OwnerOverview | null>(null);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setError('');
    try {
      setOverview(await fetchOverview());
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload, tab]);

  const afterChange = () => {
    refreshShops();
    reload();
  };

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen bg-neutral-50">
      <aside className="w-full lg:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-neutral-200 p-4 lg:py-6">
        <p className="hidden lg:block px-3 mb-4 text-xs font-semibold uppercase tracking-wide text-neutral-500">Owner</p>
        <nav aria-label="Owner dashboard" className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
          {TABS.map((t) => {
            const count = t.id === 'reviews' ? overview?.reviewsWaiting : 0;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                aria-current={tab === t.id ? 'page' : undefined}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer ${
                  tab === t.id ? 'bg-lime-200 text-black' : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{t.icon}</span>
                {t.label}
                {!!count && (
                  <span className="ml-auto min-w-6 h-6 px-1.5 rounded-full bg-black text-white text-xs font-semibold inline-flex items-center justify-center">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 min-w-0 p-4 md:p-8 space-y-6">
        <header className="bg-black rounded-2xl p-5 md:p-7">
          <p className="text-sm text-lime-200 font-medium">Owner dashboard</p>
          <h1 className="font-condensed uppercase text-3xl md:text-4xl text-white mt-1 break-words">
            {TABS.find((t) => t.id === tab)?.label}
          </h1>
          <p className="text-sm text-white/70 mt-1 break-words">Logged in as {account?.email}. Only you can see this page.</p>
        </header>

        {tab === 'overview' &&
          (overview ? (
            <Overview overview={overview} onOpen={setTab} />
          ) : (
            <Message error={error} onRetry={reload} />
          ))}
        {tab === 'reviews' && <ProductReviews onChange={afterChange} />}
        {tab === 'orders' && <ManageOrders manager={ownerOrders} onChange={afterChange} />}
        {tab === 'sellers' && <Sellers />}
        {tab === 'settings' && <Settings overview={overview} />}
      </div>
    </div>
  );
};

const Message: React.FC<{ error: string; onRetry: () => void }> = ({ error, onRetry }) =>
  error ? (
    <div className="py-12 text-center space-y-4">
      <p role="alert" className="text-base font-medium">{error}</p>
      <button onClick={onRetry} className={primaryButton}>Try again</button>
    </div>
  ) : (
    <p className="py-12 text-center text-base text-neutral-600">Loading…</p>
  );

const Overview: React.FC<{ overview: OwnerOverview; onOpen: (tab: Tab) => void }> = ({ overview: o, onOpen }) => {
  const todo = [
    o.reviewsWaiting > 0 && {
      text: `${o.reviewsWaiting} ${o.reviewsWaiting === 1 ? 'product is' : 'products are'} waiting for your approval`,
      tab: 'reviews' as Tab,
      action: 'Review'
    },
    o.own.toBePaid > 0 && {
      text: `${o.own.toBePaid} ${o.own.toBePaid === 1 ? 'order is' : 'orders are'} waiting for payment to you`,
      tab: 'orders' as Tab,
      action: 'See orders'
    },
    o.own.toSend > 0 && {
      text: `${o.own.toSend} paid ${o.own.toSend === 1 ? 'order needs' : 'orders need'} sending`,
      tab: 'orders' as Tab,
      action: 'See orders'
    },
    !o.whatsapp && {
      text: "Add your WhatsApp number so customers can pay for the store's own products",
      tab: 'settings' as Tab,
      action: 'Add number'
    },
    !o.emailReady && {
      text: "Order emails are off. Add your Gmail app password to turn them on",
      tab: 'settings' as Tab,
      action: 'How to'
    }
  ].filter(Boolean) as { text: string; tab: Tab; action: string }[];

  const stats = [
    { label: 'Paid to you, last 30 days', value: rupees(o.own.paid30Days) },
    { label: 'Paid to sellers, last 30 days', value: rupees(o.sellersOrders.paid30Days) },
    { label: 'Orders, last 30 days', value: o.orders30Days.toLocaleString('en-IN') },
    { label: 'Customers', value: o.customers.toLocaleString('en-IN') },
    { label: 'Sellers', value: o.sellers.toLocaleString('en-IN') },
    { label: 'Seller products on the store', value: o.liveProducts.toLocaleString('en-IN') }
  ];

  const orderRows = [
    { label: 'Your own products', counts: o.own },
    { label: "Sellers' products", counts: o.sellersOrders }
  ];

  return (
    <div className="space-y-6">
      <section className={`${panel} p-5 md:p-6`}>
        <h2 className="font-condensed uppercase text-xl">Needs your attention</h2>
        {todo.length === 0 ? (
          <p className="text-base text-neutral-600 mt-1">All caught up. Nothing is waiting for you.</p>
        ) : (
          <ul className="mt-3 divide-y divide-neutral-100">
            {todo.map((item) => (
              <li key={item.text} className="py-3 flex flex-col sm:flex-row sm:items-center gap-3">
                <span className="flex-1 text-base">{item.text}</span>
                <button onClick={() => onOpen(item.tab)} className={`${quietButton} self-start sm:self-auto shrink-0`}>
                  {item.action}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <dl className={`${panel} grid grid-cols-2 xl:grid-cols-3`}>
        {stats.map((s) => (
          <div key={s.label} className="p-5 border-b border-neutral-100">
            <dt className="text-sm text-neutral-600">{s.label}</dt>
            <dd className="text-2xl md:text-3xl font-semibold mt-1 break-words">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${panel} p-5 md:p-6 overflow-x-auto`}>
        <h2 className="font-condensed uppercase text-xl">Orders in progress</h2>
        <table className="w-full mt-3 text-sm min-w-[480px]">
          <thead>
            <tr className="text-left text-neutral-600">
              <th className="py-2 font-medium" />
              <th className="py-2 font-medium">Waiting for payment</th>
              <th className="py-2 font-medium">To send</th>
              <th className="py-2 font-medium">On the way</th>
              <th className="py-2 font-medium">Paid in total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {orderRows.map(({ label, counts }) => (
              <tr key={label}>
                <th className="py-3 text-left font-medium">{label}</th>
                <td className="py-3">{counts.toBePaid}</td>
                <td className="py-3">{counts.toSend}</td>
                <td className="py-3">{counts.onTheWay}</td>
                <td className="py-3">{rupees(counts.paid)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-neutral-600 mt-3">
          Sellers are paid directly on WhatsApp and send their own orders. Amounts count only payments marked as received.
        </p>
      </section>
    </div>
  );
};

const Sellers: React.FC = () => {
  const { navigateToPartnerStore } = useApp();
  const [sellers, setSellers] = useState<SellerSummary[] | null>(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setSellers(await fetchSellers());
    } catch (err) {
      setError((err as Error).message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (!sellers) return <Message error={error} onRetry={load} />;
  if (sellers.length === 0) {
    return (
      <div className={`${panel} px-4 py-16 text-center`}>
        <h2 className="text-xl font-semibold">No sellers yet</h2>
        <p className="text-base text-neutral-600 mt-1">Shops opened through "Sell with us" will show up here.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {sellers.map((s) => (
        <li key={s.id} className={`${panel} p-4 sm:p-5 space-y-4`}>
          <div className="flex items-start gap-3">
            {s.logo ? (
              <img src={s.logo} alt="" className="w-12 h-12 rounded-lg object-cover border border-neutral-200 shrink-0" />
            ) : (
              <span className="w-12 h-12 rounded-lg bg-lime-200 font-semibold inline-flex items-center justify-center shrink-0">
                {s.name.slice(0, 2).toUpperCase()}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold break-words">{s.name}</h2>
              <p className="text-sm text-neutral-600 break-words">
                {[s.location, `Joined ${new Date(s.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}`]
                  .filter(Boolean)
                  .join(' • ')}
              </p>
              <p className="text-sm text-neutral-600 break-words">
                {[s.whatsapp, s.email].filter(Boolean).join(' • ')}
                {s.joinsOffers ? ' • Joins store offers' : ''}
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm">
            {[
              ['On the store', `${s.live} of ${s.products}`],
              ['Waiting for review', s.waiting],
              ['Needs changes', s.needsChanges],
              ['Orders', `${s.orders} (${s.openOrders} open)`],
              ['Paid to them', rupees(s.paid)]
            ].map(([label, value]) => (
              <div key={label as string}>
                <dt className="text-neutral-600">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            {s.live > 0 && (
              <button onClick={() => navigateToPartnerStore(s.slug)} className={quietButton}>View shop</button>
            )}
            {s.whatsapp && (
              <a href={whatsAppLink(s.whatsapp, `Hi ${s.name}, this is The Protein Forest. `)} target="_blank" rel="noreferrer" className={quietButton}>
                WhatsApp
              </a>
            )}
            {s.email && <a href={`mailto:${s.email}`} className={quietButton}>Email</a>}
          </div>
        </li>
      ))}
    </ul>
  );
};

const Settings: React.FC<{ overview: OwnerOverview | null }> = ({ overview }) => {
  const { showToast } = useApp();
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  const test = async () => {
    setError('');
    setIsSending(true);
    try {
      showToast(`Test email sent to ${await sendTestEmail()}`, 'volt');
    } catch (err) {
      setError((err as Error).message);
    }
    setIsSending(false);
  };

  return (
    <div className="space-y-6">
      <StoreNumber />
      <section className={`${panel} p-5 md:p-6 space-y-3`}>
        <h2 className="font-condensed uppercase text-xl">Order emails</h2>
        {overview?.emailReady ? (
          <p className="text-base">
            On. Emails are sent from <strong className="break-all">{overview.emailFrom}</strong>. You get one for every new order,
            every cancellation and every product waiting for review.
          </p>
        ) : (
          <div className="text-base space-y-2">
            <p>Off. To send emails from your Gmail:</p>
            <ol className="list-decimal pl-5 space-y-1 text-neutral-700">
              <li>Turn on 2-Step Verification in your Google account.</li>
              <li>In your Google account, search for "App passwords" and create one called "Protein Forest".</li>
              <li>Open the .env file in the project folder and paste the 16-letter password after SMTP_PASSWORD=.</li>
              <li>Restart the site, then come back here and send a test email.</li>
            </ol>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button onClick={test} disabled={isSending} className={primaryButton}>
            {isSending ? 'Sending…' : 'Send me a test email'}
          </button>
          {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}
        </div>
      </section>
    </div>
  );
};
