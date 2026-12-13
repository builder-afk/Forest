import React, { useState } from 'react';
import { AccountTab, useApp } from '../context/AppContext';
import { AddressFields, detailsFormValues, toDetails } from '../components/AddressFields';
import { AuthForm } from '../components/AuthForm';
import { PasswordInput } from '../components/PasswordInput';
import { ProductCard } from '../components/ProductCard';
import { MyOrders } from '../components/Orders';
import { Subscriptions } from '../components/Subscriptions';
import { Account, changePassword } from '../utils/accountApi';

const TABS: { id: AccountTab; label: string }[] = [
  { id: 'saved', label: 'Saved' },
  { id: 'orders', label: 'Orders' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'details', label: 'Details' },
  { id: 'password', label: 'Password' }
];

const primaryButton =
  'h-11 px-5 bg-black hover:bg-neutral-800 text-white text-sm font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60';
const quietButton =
  'h-11 px-5 bg-white border border-neutral-300 hover:border-black text-black text-sm font-medium rounded-lg cursor-pointer transition-colors disabled:opacity-60';

export const AccountPage: React.FC = () => {
  const { account, accountStatus, retryAccount } = useApp();

  if (account) return <CustomerAccount key={account.id} account={account} />;
  if (accountStatus === 'loading') {
    return <p className="min-h-[70vh] flex items-center justify-center text-base text-neutral-600">Opening your account…</p>;
  }
  if (accountStatus === 'error') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 p-4 text-center">
        <p role="alert" className="text-base font-medium">We can't open accounts right now. Please try again.</p>
        <button onClick={retryAccount} className={primaryButton}>Try again</button>
      </div>
    );
  }
  return <AuthForm />;
};

const CustomerAccount: React.FC<{ account: Account }> = ({ account }) => {
  const { logOut, showToast, accountTab, setAccountTab: setTab, setCurrentView } = useApp();
  const tabs = TABS;
  const tab = tabs.some((t) => t.id === accountTab) ? accountTab : 'saved';
  const [isLeaving, setIsLeaving] = useState(false);

  const handleLogOut = async () => {
    setIsLeaving(true);
    try {
      await logOut();
      showToast("You're logged out", 'info');
    } catch (err) {
      showToast((err as Error).message, 'info');
      setIsLeaving(false);
    }
  };

  return (
    <div className="w-full min-h-[70vh] px-4 md:px-8 py-8 md:py-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-condensed uppercase text-4xl sm:text-5xl break-words">Hi, {account.name}</h1>
            <p className="text-base text-neutral-600 mt-2 break-words">
              {account.email} • Customer since{' '}
              {new Date(account.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <button onClick={handleLogOut} disabled={isLeaving} className={`${quietButton} shrink-0 self-start sm:self-auto`}>
            Log out
          </button>
        </header>

        {account.isOwner && (
          <div className="bg-black rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-condensed uppercase text-2xl text-white">You run this store</p>
              <p className="text-sm text-white/70 mt-1">Approve products, manage orders and see your sellers.</p>
            </div>
            <button
              onClick={() => setCurrentView('owner')}
              className="h-11 px-5 bg-lime-300 hover:bg-lime-200 text-black text-sm font-semibold rounded-lg cursor-pointer shrink-0"
            >
              Open owner dashboard
            </button>
          </div>
        )}

        <nav aria-label="Account" className="flex gap-6 border-b border-neutral-200 overflow-x-auto no-scrollbar">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              className={`h-12 border-b-2 text-base font-medium whitespace-nowrap cursor-pointer transition-colors ${
                tab === t.id ? 'border-black text-black' : 'border-transparent text-neutral-600 hover:text-black'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {tab === 'saved' && <SavedProducts />}
        {tab === 'orders' && (
          <MyOrders empty={<EmptyState title="No orders yet" text="Your orders will show up here." />} />
        )}
        {tab === 'subscriptions' && (
          <Subscriptions
            empty={<EmptyState title="No subscriptions" text="Subscribe on a product page to save 15% and get it every 4 weeks." />}
          />
        )}
        {tab === 'details' && <DetailsForm account={account} />}
        {tab === 'password' && (
          <div className="max-w-xl space-y-10">
            <PasswordForm email={account.email} />
            <DeleteAccount email={account.email} />
          </div>
        )}
      </div>
    </div>
  );
};

const EmptyState: React.FC<{ title: string; text: string }> = ({ title, text }) => {
  const { setCurrentView, setSelectedCategoryFilter, setSearchQuery } = useApp();
  return (
    <div className="border border-neutral-200 rounded-xl px-4 py-16 text-center">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-base text-neutral-600 mt-1 mb-5">{text}</p>
      <button
        onClick={() => {
          setSearchQuery('');
          setSelectedCategoryFilter('all');
          setCurrentView('catalog');
        }}
        className={primaryButton}
      >
        Browse products
      </button>
    </div>
  );
};

const SavedProducts: React.FC = () => {
  const { allProducts, savedProductIds, toggleSaveProduct, navigateToProduct, openFlavorDrawer, addToCart } = useApp();
  const products = allProducts.filter((p) => savedProductIds.includes(p.id));

  if (products.length === 0) {
    return <EmptyState title="Nothing saved yet" text="Tap the heart on a product to keep it here." />;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isSaved
          onNavigate={navigateToProduct}
          onToggleSave={toggleSaveProduct}
          onOpenDrawer={openFlavorDrawer}
          onAddToCart={addToCart}
        />
      ))}
    </div>
  );
};

const DetailsForm: React.FC<{ account: Account }> = ({ account }) => {
  const { updateAccount, showToast } = useApp();
  const [form, setForm] = useState(() => detailsFormValues(account));
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      await updateAccount(toDetails(form));
      showToast('Details saved', 'volt');
    } catch (err) {
      setError((err as Error).message);
    }
    setIsBusy(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
      <AddressFields values={form} onChange={setForm} />
      {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}
      <button type="submit" disabled={isBusy} className={primaryButton}>
        {isBusy ? 'Saving…' : 'Save details'}
      </button>
    </form>
  );
};

const PasswordForm: React.FC<{ email: string }> = ({ email }) => {
  const { showToast } = useApp();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      await changePassword(current, next);
      setCurrent('');
      setNext('');
      showToast('Password changed. Other devices are logged out.', 'volt');
    } catch (err) {
      setError((err as Error).message);
    }
    setIsBusy(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-xl font-semibold">Change your password</h2>
      {/* Tells password managers which account this is */}
      <input type="hidden" name="username" autoComplete="username" value={email} readOnly />
      <PasswordInput label="Current password" value={current} onChange={setCurrent} />
      <PasswordInput label="New password" hint="at least 8 characters" isNew value={next} onChange={setNext} />
      {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}
      <button type="submit" disabled={isBusy} className={primaryButton}>
        {isBusy ? 'Saving…' : 'Change password'}
      </button>
    </form>
  );
};

const DeleteAccount: React.FC<{ email: string }> = ({ email }) => {
  const { deleteAccount, showToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      await deleteAccount(password);
      showToast('Your account is deleted', 'info');
    } catch (err) {
      setError((err as Error).message);
      setIsBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-neutral-200 pt-8 space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Delete your account</h2>
        <p className="text-base text-neutral-600 mt-1">
          This removes your details, address, cart and saved products for good. We keep a record of orders you've placed.
        </p>
      </div>
      {!isOpen ? (
        <button type="button" onClick={() => setIsOpen(true)} className={quietButton}>Delete account</button>
      ) : (
        <>
          <PasswordInput label={`Password for ${email}`} value={password} onChange={setPassword} />
          {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isBusy}
              className="h-11 px-5 bg-error hover:opacity-90 text-white text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60"
            >
              Delete for good
            </button>
            <button type="button" onClick={() => setIsOpen(false)} className={quietButton}>Cancel</button>
          </div>
        </>
      )}
    </form>
  );
};
