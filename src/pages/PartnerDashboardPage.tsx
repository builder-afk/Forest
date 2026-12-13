import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Field, ProductEditor, inputClass } from '../components/ProductEditor';
import { ManageOrders } from '../components/Orders';
import { sellerOrders } from '../utils/ordersApi';
import {
  SHOP_CATEGORIES,
  Shop,
  ShopProduct,
  createShop,
  deleteProduct,
  fetchOwnShop,
  updateProduct,
  updateShop,
  uploadImage
} from '../utils/shopApi';

const KEY_STORAGE = 'protein-forest-shop-key';
const LOW_STOCK = 10;

type Tab = 'overview' | 'products' | 'orders' | 'settings';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: 'speed' },
  { id: 'orders', label: 'Orders', icon: 'local_shipping' },
  { id: 'products', label: 'Products', icon: 'inventory_2' },
  { id: 'settings', label: 'Shop details', icon: 'storefront' }
];

const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const primaryButton =
  'px-5 py-2.5 bg-black hover:bg-neutral-800 text-white text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5';
const quietButton =
  'px-4 py-2.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-medium rounded-lg cursor-pointer disabled:opacity-60';
const panel = 'bg-surface-container-lowest rounded-xl border border-neutral-200 shadow-sm';

export const PartnerDashboardPage: React.FC = () => {
  const { refreshShops } = useApp();
  const [shopKey, setShopKey] = useState(() => localStorage.getItem(KEY_STORAGE) || '');
  const [shop, setShop] = useState<Shop | null>(null);
  const [loadError, setLoadError] = useState('');

  const load = useCallback(async () => {
    setLoadError('');
    try {
      setShop(await fetchOwnShop(shopKey));
    } catch (err) {
      setLoadError((err as Error).message);
    }
  }, [shopKey]);

  useEffect(() => {
    if (shopKey && !shop) load();
  }, [shopKey, shop, load]);

  // Keep the public storefront in step with every change made here.
  const handleShopChange = (updated: Shop) => {
    setShop(updated);
    refreshShops();
  };

  const signIn = (key: string, opened: Shop) => {
    localStorage.setItem(KEY_STORAGE, key);
    setShop(opened);
    setShopKey(key);
    refreshShops();
  };

  const signOut = () => {
    localStorage.removeItem(KEY_STORAGE);
    setShopKey('');
    setShop(null);
    setLoadError('');
  };

  if (!shopKey) return <ShopSetup onReady={signIn} />;

  if (!shop) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-6 text-center bg-surface">
        {loadError ? (
          <>
            <p role="alert" className="text-base font-medium text-on-surface">{loadError}</p>
            <div className="flex gap-3">
              <button onClick={load} className={primaryButton}>Try again</button>
              <button onClick={signOut} className={quietButton}>Use another shop</button>
            </div>
          </>
        ) : (
          <p className="text-sm font-medium text-on-surface-variant">Opening your shop…</p>
        )}
      </div>
    );
  }

  return <ShopAdmin shop={shop} shopKey={shopKey} onChange={handleShopChange} onSignOut={signOut} />;
};

// --- First visit: create a shop or open an existing one -------------------------

const ShopSetup: React.FC<{ onReady: (key: string, shop: Shop) => void }> = ({ onReady }) => {
  const { showToast } = useApp();
  const [mode, setMode] = useState<'create' | 'open'>('create');
  const [value, setValue] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  const switchMode = () => {
    setMode(mode === 'create' ? 'open' : 'create');
    setValue('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      if (mode === 'create') {
        const { shop, key } = await createShop(value, whatsapp);
        showToast(`${shop.name} is ready. Add your first product.`, 'volt');
        onReady(key, shop);
      } else {
        const key = value.trim();
        onReady(key, await fetchOwnShop(key));
      }
    } catch (err) {
      setError((err as Error).message);
      setIsBusy(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 bg-surface">
      <form onSubmit={handleSubmit} className={`${panel} w-full max-w-md p-6 sm:p-8 space-y-5`}>
        <div>
          <h1 className="font-condensed uppercase text-2xl sm:text-3xl text-on-surface">
            {mode === 'create' ? 'Open your shop' : 'Open an existing shop'}
          </h1>
          <p className="text-sm text-on-surface-variant mt-1.5">
            {mode === 'create'
              ? 'Your products will be listed together under this name in the storefront.'
              : 'Paste the access key from the Shop details page.'}
          </p>
        </div>
        {mode === 'create' ? (
          <>
            <Field label="Shop name">
              <input key="name" required autoFocus maxLength={60} value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} />
            </Field>
            <Field label="WhatsApp number" hint="where customers pay you">
              <input required type="tel" autoComplete="tel" maxLength={25} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className={inputClass} />
            </Field>
          </>
        ) : (
          <Field label="Access key">
            <input key="key" required autoFocus type="password" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} />
          </Field>
        )}
        {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}
        <button type="submit" disabled={isBusy} className={`${primaryButton} w-full`}>
          {isBusy ? 'One moment…' : mode === 'create' ? 'Create shop' : 'Open shop'}
        </button>
        <button type="button" onClick={switchMode} className="w-full text-sm font-medium text-on-surface underline underline-offset-4 cursor-pointer">
          {mode === 'create' ? 'I already have a shop' : 'Create a new shop instead'}
        </button>
      </form>
    </div>
  );
};

// --- The admin panel -------------------------------------------------------------

interface AdminProps {
  shop: Shop;
  shopKey: string;
  onChange: (shop: Shop) => void;
  onSignOut: () => void;
}

const ShopAdmin: React.FC<AdminProps> = ({ shop, shopKey, onChange, onSignOut }) => {
  const { setCurrentView, navigateToPartnerStore, showToast } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  // undefined = closed, null = adding a new product
  const [editing, setEditing] = useState<ShopProduct | null | undefined>(undefined);
  const manager = useMemo(() => sellerOrders(shopKey), [shopKey]);
  // Orders change the stock
  const reloadShop = () => fetchOwnShop(shopKey).then(onChange, () => {});
  const closeEditor = useCallback(() => setEditing(undefined), []);

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen bg-surface">
      <aside className="w-full lg:w-60 shrink-0 bg-surface-container-low border-b lg:border-b-0 lg:border-r border-neutral-200 p-4 lg:py-6">
        <div className="p-1 bg-surface-container rounded-lg flex gap-1 mb-4 lg:mb-6">
          <button
            onClick={() => setCurrentView('account')}
            className="flex-1 py-1.5 rounded-md text-sm font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            My Account
          </button>
          <span className="flex-1 py-1.5 text-center rounded-md bg-surface-container-lowest text-xs text-on-surface font-semibold shadow-sm">
            My Shop
          </span>
        </div>
        <nav aria-label="Shop admin" className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer ${
                tab === t.id
                  ? 'bg-primary-container text-on-primary-fixed'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 min-w-0 p-4 md:p-8 space-y-6">
        <header className="bg-inverse-surface rounded-2xl p-5 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <ShopLogo name={shop.name} logo={shop.logo} className="w-16 h-16" />
            <div className="min-w-0">
              <h1 className="text-2xl md:text-3xl font-semibold text-white break-words">{shop.name}</h1>
              {(shop.tagline || shop.location) && (
                <p className="text-sm text-white/80 mt-1">
                  {[shop.tagline, shop.location].filter(Boolean).join(' • ')}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-2.5 flex-wrap shrink-0">
            {shop.products.some((p) => p.isOnStore && p.status === 'live') ? (
              <button
                onClick={() => navigateToPartnerStore(shop.slug)}
                className="px-4 py-2.5 rounded-lg border border-white/40 text-white text-sm font-medium hover:bg-white/10 cursor-pointer"
              >
                View storefront
              </button>
            ) : (
              <p className="max-w-56 text-sm text-white/80 self-center">
                Your shop goes on the store once a product is approved.
              </p>
            )}
            <button
              onClick={() => setEditing(null)}
              className="px-4 py-2.5 rounded-lg bg-lime-300 hover:bg-lime-200 text-black text-sm font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add product
            </button>
          </div>
        </header>

        {tab === 'overview' && <Overview shop={shop} onAdd={() => setEditing(null)} onEdit={setEditing} />}
        {tab === 'orders' && <ManageOrders manager={manager} onChange={reloadShop} />}
        {tab === 'products' && (
          <ProductsPanel shop={shop} shopKey={shopKey} onChange={onChange} onAdd={() => setEditing(null)} onEdit={setEditing} />
        )}
        {tab === 'settings' && (
          <SettingsPanel shop={shop} shopKey={shopKey} onChange={onChange} onSignOut={onSignOut} />
        )}
      </div>

      {editing !== undefined && (
        <ProductEditor
          shopKey={shopKey}
          product={editing}
          onClose={closeEditor}
          onSaved={(updated, message) => {
            onChange(updated);
            closeEditor();
            setTab('products');
            showToast(message, 'volt');
          }}
        />
      )}
    </div>
  );
};

const ShopLogo: React.FC<{ name: string; logo: string; className?: string }> = ({ name, logo, className = '' }) =>
  logo ? (
    <img src={logo} alt="" className={`${className} rounded-xl object-contain bg-white shrink-0`} />
  ) : (
    <span className={`${className} rounded-xl bg-primary-container text-on-primary-fixed flex items-center justify-center text-2xl font-semibold shrink-0`}>
      {name.slice(0, 2).toUpperCase()}
    </span>
  );

const EmptyProducts: React.FC<{ onAdd: () => void }> = ({ onAdd }) => (
  <div className={`${panel} py-14 px-6 text-center`}>
    <h2 className="font-condensed uppercase text-xl text-on-surface">No products yet</h2>
    <p className="text-sm text-on-surface-variant mt-1 mb-5">
      Add a product with its photos and price to start selling.
    </p>
    <button onClick={onAdd} className={`${primaryButton} mx-auto`}>Add your first product</button>
  </div>
);

/** Where a product stands with customers and with the store owner's review. */
function storeState(p: ShopProduct): { label: string; className: string } {
  if (p.status === 'hidden') return { label: 'Hidden', className: 'text-on-surface-variant' };
  if (p.review === 'rejected') return { label: 'Needs changes', className: 'text-error' };
  if (p.review === 'pending') {
    return p.isOnStore
      ? { label: 'Live, changes waiting for approval', className: 'text-on-surface' }
      : { label: 'Waiting for approval', className: 'text-on-surface-variant' };
  }
  return { label: 'Live', className: 'text-on-surface' };
}

const Overview: React.FC<{ shop: Shop; onAdd: () => void; onEdit: (p: ShopProduct) => void }> = ({ shop, onAdd, onEdit }) => {
  const { products } = shop;
  if (products.length === 0) return <EmptyProducts onAdd={onAdd} />;

  const lowStock = products.filter((p) => p.stock <= LOW_STOCK).sort((a, b) => a.stock - b.stock);
  const stats = [
    { label: 'Live in storefront', value: products.filter((p) => p.status === 'live' && p.isOnStore).length },
    { label: 'Waiting for approval', value: products.filter((p) => p.review === 'pending').length },
    { label: 'Units in stock', value: products.reduce((sum, p) => sum + p.stock, 0).toLocaleString('en-IN') },
    { label: 'Stock value', value: rupees(products.reduce((sum, p) => sum + p.stock * p.price, 0)) }
  ];

  return (
    <>
      <dl className={`${panel} grid grid-cols-2 xl:grid-cols-4`}>
        {stats.map((s) => (
          <div key={s.label} className="p-5">
            <dt className="text-sm font-medium text-on-surface-variant">{s.label}</dt>
            <dd className="text-2xl md:text-3xl font-semibold text-on-surface mt-1 break-words">{s.value}</dd>
          </div>
        ))}
      </dl>
      <section className={`${panel} p-5 md:p-6`}>
        <h2 className="font-condensed uppercase text-xl text-on-surface">Running low</h2>
        {lowStock.length === 0 ? (
          <p className="text-sm text-on-surface-variant mt-1">
            Every product has more than {LOW_STOCK} units in stock.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-surface-container">
            {lowStock.map((p) => (
              <li key={p.id} className="py-3 flex items-center gap-3">
                <img src={p.images[0]} alt="" className="w-11 h-11 rounded-lg object-cover border border-neutral-200" />
                <span className="flex-1 min-w-0 text-sm font-medium text-on-surface truncate">{p.name}</span>
                <span className="text-sm font-semibold text-error whitespace-nowrap">
                  {p.stock === 0 ? 'Sold out' : `${p.stock} left`}
                </span>
                <button onClick={() => onEdit(p)} className={quietButton}>Update</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
};

interface ProductsPanelProps {
  shop: Shop;
  shopKey: string;
  onChange: (shop: Shop) => void;
  onAdd: () => void;
  onEdit: (product: ShopProduct) => void;
}

const ProductsPanel: React.FC<ProductsPanelProps> = ({ shop, shopKey, onChange, onAdd, onEdit }) => {
  const { showToast } = useApp();
  const [query, setQuery] = useState('');
  const [busyId, setBusyId] = useState('');
  const [confirmId, setConfirmId] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? shop.products.filter((p) => p.name.toLowerCase().includes(q)) : shop.products;
  }, [shop.products, query]);

  const run = async (product: ShopProduct, action: () => Promise<Shop>, message: string) => {
    setBusyId(product.id);
    try {
      onChange(await action());
      showToast(message, 'volt');
    } catch (err) {
      showToast((err as Error).message, 'info');
    } finally {
      setBusyId('');
      setConfirmId('');
    }
  };

  if (shop.products.length === 0) return <EmptyProducts onAdd={onAdd} />;

  return (
    <section className={panel}>
      <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="font-condensed uppercase text-xl text-on-surface">
          {shop.products.length} {shop.products.length === 1 ? 'product' : 'products'}
        </h2>
        <input
          type="search"
          aria-label="Search your products"
          placeholder="Search your products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`${inputClass} sm:max-w-64`}
        />
      </div>
      <ul className="divide-y divide-surface-container border-t border-neutral-200">
        {visible.map((p) => {
          const isLive = p.status === 'live';
          const isBusy = busyId === p.id;
          const state = storeState(p);
          return (
            <li key={p.id} className="p-4 md:px-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <img src={p.images[0]} alt="" className="w-16 h-16 rounded-lg object-cover border border-neutral-200 bg-white" />
              <div className="flex-1 min-w-[180px]">
                <p className="text-sm font-semibold text-on-surface break-words">{p.name}</p>
                <p className="text-sm font-medium text-on-surface-variant mt-0.5">
                  {[SHOP_CATEGORIES.find((c) => c.id === p.category)?.label, p.size].filter(Boolean).join(' • ')}
                </p>
                {p.review === 'rejected' && p.reviewNote && (
                  <p className="text-sm text-on-surface mt-1.5 break-words whitespace-pre-line">
                    <span className="font-semibold">Store owner: </span>
                    {p.reviewNote} Edit the product to send it again.
                  </p>
                )}
              </div>
              <span className="text-sm font-semibold text-on-surface w-20">{rupees(p.price)}</span>
              <span className={`text-sm font-medium w-24 ${p.stock <= LOW_STOCK ? 'text-error' : 'text-on-surface'}`}>
                {p.stock === 0 ? 'Sold out' : `${p.stock.toLocaleString('en-IN')} in stock`}
              </span>
              <span className={`text-sm font-medium w-36 ${state.className}`}>{state.label}</span>
              <div className="flex gap-2 ml-auto">
                {confirmId === p.id ? (
                  <>
                    <button
                      disabled={isBusy}
                      onClick={() => run(p, () => deleteProduct(shopKey, p.id), `${p.name} deleted`)}
                      className="px-4 py-2.5 bg-error text-on-error text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60"
                    >
                      Delete for good
                    </button>
                    <button disabled={isBusy} onClick={() => setConfirmId('')} className={quietButton}>Keep</button>
                  </>
                ) : (
                  <>
                    <button disabled={isBusy} onClick={() => onEdit(p)} className={quietButton}>Edit</button>
                    <button
                      disabled={isBusy}
                      onClick={() =>
                        run(
                          p,
                          () => updateProduct(shopKey, p.id, { status: isLive ? 'hidden' : 'live' }),
                          isLive
                            ? `${p.name} hidden from the storefront`
                            : p.isOnStore
                              ? `${p.name} is live in your storefront`
                              : `${p.name} will show once it's approved`
                        )
                      }
                      className={quietButton}
                    >
                      {isLive ? 'Hide' : 'Show'}
                    </button>
                    <button disabled={isBusy} onClick={() => setConfirmId(p.id)} className={quietButton}>Delete</button>
                  </>
                )}
              </div>
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="p-10 text-center text-sm font-medium text-on-surface-variant">No products match "{query}".</li>
        )}
      </ul>
    </section>
  );
};

const SettingsPanel: React.FC<AdminProps> = ({ shop, shopKey, onChange, onSignOut }) => {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    name: shop.name,
    tagline: shop.tagline,
    bio: shop.bio,
    location: shop.location,
    whatsapp: shop.whatsapp || '',
    email: shop.email || ''
  });
  const [joinsOffers, setJoinsOffers] = useState(shop.joinsOffers);
  const [logo, setLogo] = useState<{ src: string; file?: File }>({ src: shop.logo });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);

  useEffect(() => () => void (logo.file && URL.revokeObjectURL(logo.src)), [logo]);

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);
    try {
      const logoUrl = logo.file ? await uploadImage(shopKey, logo.file) : logo.src;
      const updated = await updateShop(shopKey, { ...form, joinsOffers, logo: logoUrl });
      setLogo({ src: updated.logo });
      onChange(updated);
      showToast('Shop details saved', 'volt');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(shopKey);
      showToast('Access key copied', 'volt');
    } catch {
      // Clipboard access can be blocked, so let them copy it by hand.
      setShowKey(true);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      <form onSubmit={handleSubmit} className={`${panel} xl:col-span-2 p-5 md:p-6 space-y-5`}>
        <h2 className="font-condensed uppercase text-xl text-on-surface">Shop details</h2>
        <div className="flex items-center gap-4">
          <ShopLogo name={form.name || shop.name} logo={logo.src} className="w-20 h-20" />
          <div className="flex gap-2 flex-wrap">
            <button type="button" onClick={() => logoInput.current?.click()} className={quietButton}>
              {logo.src ? 'Change logo' : 'Upload logo'}
            </button>
            {logo.src && (
              <button type="button" onClick={() => setLogo({ src: '' })} className={quietButton}>Remove</button>
            )}
          </div>
          <input
            ref={logoInput}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            aria-label="Choose a shop logo"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setLogo({ src: URL.createObjectURL(file), file });
              e.target.value = '';
            }}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Shop name">
            <input required maxLength={60} value={form.name} onChange={set('name')} className={inputClass} />
          </Field>
          <Field label="Location" hint="optional">
            <input maxLength={100} value={form.location} onChange={set('location')} className={inputClass} />
          </Field>
          <Field label="WhatsApp number" hint="where customers pay you">
            <input required type="tel" maxLength={25} value={form.whatsapp} onChange={set('whatsapp')} className={inputClass} />
          </Field>
          <Field label="Email for order alerts" hint="optional">
            <input type="email" maxLength={254} value={form.email} onChange={set('email')} className={inputClass} />
          </Field>
          <Field label="Tagline" hint="optional" className="sm:col-span-2">
            <input maxLength={100} value={form.tagline} onChange={set('tagline')} className={inputClass} />
          </Field>
          <Field label="About your shop" hint="optional" className="sm:col-span-2">
            <textarea rows={4} maxLength={1000} value={form.bio} onChange={set('bio')} className={inputClass} />
          </Field>
        </div>
        <label className="flex items-start gap-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={joinsOffers}
            onChange={(e) => setJoinsOffers(e.target.checked)}
            className="w-5 h-5 mt-0.5 accent-black shrink-0"
          />
          <span>
            <strong className="block font-semibold">Join store offers</strong>
            Customers can subscribe to your products for 15% off and use store codes like FOREST25 (25% off). The
            discount comes out of your sales.
          </span>
        </label>
        {error && <p role="alert" className="text-sm font-medium text-error">{error}</p>}
        <button type="submit" disabled={isSaving} className={primaryButton}>
          {isSaving ? 'Saving…' : 'Save shop details'}
        </button>
      </form>

      <section className={`${panel} p-5 md:p-6 space-y-4`}>
        <h2 className="font-condensed uppercase text-xl text-on-surface">Access key</h2>
        <p className="text-sm text-on-surface-variant">
          This key opens your shop on another device. Keep a private copy: without it, a cleared
          browser can't get back in.
        </p>
        {showKey && (
          <code className="block p-3 rounded-lg bg-surface-container-low text-xs break-all select-all">{shopKey}</code>
        )}
        <div className="flex gap-2 flex-wrap">
          <button onClick={copyKey} className={primaryButton}>Copy key</button>
          <button onClick={() => setShowKey(!showKey)} className={quietButton}>{showKey ? 'Hide key' : 'Show key'}</button>
          <button
            onClick={() => {
              if (window.confirm('Have you saved your access key? You need it to open this shop again.')) onSignOut();
            }}
            className={quietButton}
          >
            Sign out
          </button>
        </div>
      </section>
    </div>
  );
};
