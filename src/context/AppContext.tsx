import React, { createContext, useCallback, useContext, useMemo, useRef, useState, useEffect } from 'react';
import { Product, CartItem, Flavor, SizeOption } from '../types';
import { PRODUCTS } from '../data/mockData';
import { PARTNER_BRANDS, getPartnerBrandById } from '../data/partnerBrands';
import { parseCurrentRoute, syncBrowserUrl } from '../utils/router';
import { Shop, fetchShops, toProduct } from '../utils/shopApi';
import { Account, AccountDetails } from '../utils/accountApi';
import { Pricing, Promo, priceCart } from '../utils/pricing';
import { lineKey, useCustomer } from '../hooks/useCustomer';

export type AppView =
  | 'marketplace'
  | 'catalog'
  | 'pdp'
  | 'account'
  | 'checkout'
  | 'partner-dashboard'
  | 'owner'
  | 'partner-storefront';

export type AccountTab = 'saved' | 'orders' | 'subscriptions' | 'details' | 'password';

interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'volt';
}

interface AppContextType {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  selectedProduct: Product;
  setSelectedProduct: (product: Product) => void;
  navigateToProduct: (productSlugOrId: string) => void;
  
  // Seller shops (created in the admin panel)
  shops: Shop[];
  shopsStatus: 'loading' | 'ready' | 'error';
  refreshShops: () => Promise<void>;
  /** Sellers' products followed by the built-in catalog. */
  allProducts: Product[];
  /** Product link being opened that isn't in the built-in catalog or a loaded shop. */
  unresolvedProductSlug: string | null;

  // Partner Storefront Navigation
  selectedPartnerSlug: string;
  setSelectedPartnerSlug: (slug: string) => void;
  navigateToPartnerStore: (slug: string) => void;
  
  // Drawer & Modal controls
  isFlavorDrawerOpen: boolean;
  flavorDrawerProduct: Product | null;
  openFlavorDrawer: (product?: Product) => void;
  closeFlavorDrawer: () => void;
  
  
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (
    product: Product,
    flavor?: Flavor,
    size?: SizeOption,
    quantity?: number,
    isSubscription?: boolean
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQuantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  /** The promo code in use, if any. */
  promo: Promo | null;
  setPromo: (promo: Promo | null) => void;
  /** What the cart costs, with the discount and delivery. */
  pricing: Pricing;
  
  // Customer account (null for visitors)
  account: Account | null;
  accountStatus: 'loading' | 'ready' | 'error';
  retryAccount: () => void;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
  updateAccount: (details: AccountDetails) => Promise<void>;
  deleteAccount: (password: string) => Promise<void>;
  accountTab: AccountTab;
  setAccountTab: (tab: AccountTab) => void;
  openAccountTab: (tab: AccountTab) => void;

  // Saved / Wishlist
  savedProductIds: string[];
  toggleSaveProduct: (productId: string) => void;
  isProductSaved: (productId: string) => boolean;

  // Search query & global filter
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (cat: string) => void;

  // Toast
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'volt') => void;
}

const findProduct = (products: Product[], slugOrIdOrName: string) => {
  const query = slugOrIdOrName.trim().toLowerCase();
  return products.find(
    (p) =>
      p.id.toLowerCase() === query ||
      p.slug.toLowerCase() === query ||
      p.name.toLowerCase() === query
  );
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize route from current browser URL
  const initialRoute = parseCurrentRoute();
  const [currentView, setCurrentViewInternal] = useState<AppView>(initialRoute.view);
  const [selectedPartnerSlug, setSelectedPartnerSlugInternal] = useState<string>(
    initialRoute.partnerSlug || PARTNER_BRANDS[0].id
  );
  
  const initialProduct = initialRoute.productSlug
    ? findProduct(PRODUCTS, initialRoute.productSlug)
    : PRODUCTS[0];
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct || PRODUCTS[0]);
  const [unresolvedProductSlug, setUnresolvedProductSlug] = useState<string | null>(
    initialProduct ? null : initialRoute.productSlug || null
  );

  // Seller shops
  const [shops, setShops] = useState<Shop[]>([]);
  const [shopsStatus, setShopsStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const allProducts = useMemo(
    () => [...shops.flatMap((shop) => shop.products.map((p) => toProduct(shop, p))), ...PRODUCTS],
    [shops]
  );
  // Lets long-lived listeners read the latest products.
  const allProductsRef = useRef(allProducts);
  allProductsRef.current = allProducts;

  const refreshShops = useCallback(async () => {
    try {
      setShops(await fetchShops());
      setShopsStatus('ready');
    } catch {
      setShopsStatus((prev) => (prev === 'ready' ? prev : 'error'));
    }
  }, []);

  useEffect(() => {
    refreshShops();
  }, [refreshShops]);

  // Once shops arrive, open a product link that pointed at a seller's product.
  useEffect(() => {
    if (!unresolvedProductSlug) return;
    const found = findProduct(allProducts, unresolvedProductSlug);
    if (found) {
      setSelectedProduct(found);
      setUnresolvedProductSlug(null);
    }
  }, [allProducts, unresolvedProductSlug]);

  // Shop and product names load after the first render, so refresh the tab title then.
  useEffect(() => {
    if (currentView === 'partner-storefront') {
      const shop = shops.find((s) => s.slug === selectedPartnerSlug);
      if (shop) syncBrowserUrl({ view: currentView, partnerSlug: shop.slug, title: shop.name }, true);
    } else if (currentView === 'pdp' && selectedProduct.shop && !unresolvedProductSlug) {
      syncBrowserUrl(
        { view: currentView, productSlug: selectedProduct.slug, title: selectedProduct.name },
        true
      );
    }
  }, [shops, currentView, selectedPartnerSlug, selectedProduct, unresolvedProductSlug]);
  
  // Drawer states
  const [isFlavorDrawerOpen, setIsFlavorDrawerOpen] = useState(false);
  const [flavorDrawerProduct, setFlavorDrawerProduct] = useState<Product | null>(null);
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Customer, cart and saved products
  const { bag, setBag, ...customer } = useCustomer();
  const savedProductIds = bag.saved;
  const [accountTab, setAccountTab] = useState<AccountTab>('saved');
  const [promo, setPromo] = useState<Promo | null>(null);

  // Products that are no longer sold drop out of the cart until they come back.
  const cart = useMemo(
    () =>
      bag.cart.flatMap((line): CartItem[] => {
        const product = allProducts.find((p) => p.id === line.productId);
        const flavor = product?.flavors.find((f) => f.id === line.flavorId);
        const size = product?.sizes.find((s) => s.id === line.sizeId);
        if (!product || !flavor || !size) return [];
        return [
          {
            id: lineKey(line),
            product,
            flavor,
            size,
            quantity: line.quantity,
            isSubscription: line.isSubscription,
            frequency: line.isSubscription ? 'Every 4 Weeks' : undefined
          }
        ];
      }),
    [bag.cart, allProducts]
  );

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'volt' = 'volt') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const setCurrentView = (view: AppView) => {
    setCurrentViewInternal(view);
    setUnresolvedProductSlug(null);
    syncBrowserUrl({
      view,
      partnerSlug: selectedPartnerSlug,
      productSlug: selectedProduct.slug
    });
  };

  const openAccountTab = (tab: AccountTab) => {
    setAccountTab(tab);
    setCurrentView('account');
  };

  const setSelectedPartnerSlug = (slug: string) => {
    const brand = getPartnerBrandById(slug);
    const validSlug = brand ? brand.id : slug;
    setSelectedPartnerSlugInternal(validSlug);
    if (currentView === 'partner-storefront') {
      syncBrowserUrl({ view: 'partner-storefront', partnerSlug: validSlug });
    }
  };

  const navigateToPartnerStore = (slug: string) => {
    const brand = getPartnerBrandById(slug);
    const validSlug = brand ? brand.id : slug;
    setSelectedPartnerSlugInternal(validSlug);
    setCurrentViewInternal('partner-storefront');
    syncBrowserUrl({ view: 'partner-storefront', partnerSlug: validSlug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProduct = (productSlugOrId: string) => {
    const found = findProduct(allProducts, productSlugOrId);
    setUnresolvedProductSlug(null);
    if (found) {
      setSelectedProduct(found);
      setCurrentViewInternal('pdp');
      syncBrowserUrl({ view: 'pdp', productSlug: found.slug });
    } else {
      setCurrentViewInternal('pdp');
      syncBrowserUrl({ view: 'pdp', productSlug: productSlugOrId });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFlavorDrawer = (product?: Product) => {
    const target = product || selectedProduct;
    setFlavorDrawerProduct(target);
    setIsFlavorDrawerOpen(true);
  };

  const closeFlavorDrawer = () => {
    setIsFlavorDrawerOpen(false);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (
    product: Product,
    flavor?: Flavor,
    size?: SizeOption,
    quantity = 1,
    isSubscription = false
  ) => {
    if (!product.inStock) {
      showToast(`${product.name} is sold out right now.`, 'info');
      return;
    }
    const chosenFlavor = flavor || product.flavors.find((f) => f.inStock) || product.flavors[0];
    const chosenSize = size || product.sizes[0];
    const line = {
      productId: product.id,
      flavorId: chosenFlavor.id,
      sizeId: chosenSize.id,
      quantity,
      isSubscription
    };
    const key = lineKey(line);
    setBag((prev) => ({
      ...prev,
      cart: prev.cart.some((l) => lineKey(l) === key)
        ? prev.cart.map((l) => (lineKey(l) === key ? { ...l, quantity: Math.min(99, l.quantity + quantity) } : l))
        : [line, ...prev.cart]
    }));
    showToast(`Added ${quantity}x ${product.name} (${chosenFlavor.name}) to cart!`, 'volt');
  };

  const removeFromCart = (cartItemId: string) => {
    setBag((prev) => ({ ...prev, cart: prev.cart.filter((line) => lineKey(line) !== cartItemId) }));
    showToast('Removed from cart.', 'info');
  };

  const updateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setBag((prev) => ({
      ...prev,
      cart: prev.cart.map((line) =>
        lineKey(line) === cartItemId ? { ...line, quantity: Math.min(99, newQuantity) } : line
      )
    }));
  };

  const clearCart = () => {
    setBag((prev) => ({ ...prev, cart: [] }));
    setPromo(null);
  };

  const pricing = useMemo(() => priceCart(cart, promo), [cart, promo]);
  const cartTotal = pricing.subtotal;

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const toggleSaveProduct = (productId: string) => {
    if (savedProductIds.includes(productId)) {
      setBag((prev) => ({ ...prev, saved: prev.saved.filter((id) => id !== productId) }));
      showToast('Removed from your saved products', 'info');
    } else {
      setBag((prev) => ({ ...prev, saved: [...prev.saved, productId] }));
      showToast('Saved', 'volt');
    }
  };

  const isProductSaved = (productId: string) => savedProductIds.includes(productId);

  // Close modals on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeFlavorDrawer();
        closeCart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen to browser Back / Forward buttons and sync state from URL
  useEffect(() => {
    // Initial sync to ensure canonical URL formatting
    syncBrowserUrl(
      {
        view: currentView,
        partnerSlug: selectedPartnerSlug,
        productSlug: unresolvedProductSlug || selectedProduct.slug
      },
      true
    );

    const handlePopState = () => {
      const route = parseCurrentRoute();
      setCurrentViewInternal(route.view);
      if (route.partnerSlug) {
        const brand = getPartnerBrandById(route.partnerSlug);
        setSelectedPartnerSlugInternal(brand ? brand.id : route.partnerSlug);
      }
      if (route.productSlug) {
        const prod = findProduct(allProductsRef.current, route.productSlug);
        if (prod) setSelectedProduct(prod);
        setUnresolvedProductSlug(prod ? null : route.productSlug);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedProduct,
        setSelectedProduct,
        navigateToProduct,
        shops,
        shopsStatus,
        refreshShops,
        allProducts,
        unresolvedProductSlug,
        selectedPartnerSlug,
        setSelectedPartnerSlug,
        navigateToPartnerStore,
        isFlavorDrawerOpen,
        flavorDrawerProduct,
        openFlavorDrawer,
        closeFlavorDrawer,
        isCartOpen,
        openCart,
        closeCart,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        promo,
        setPromo,
        pricing,
        accountTab,
        setAccountTab,
        openAccountTab,
        ...customer,
        savedProductIds,
        toggleSaveProduct,
        isProductSaved,
        searchQuery,
        setSearchQuery,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        toasts,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

