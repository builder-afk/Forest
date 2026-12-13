import React, { useEffect, Suspense, lazy } from 'react';
import { useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageSkeleton } from './components/SkeletonLoader';
import { ToastContainer } from './components/ToastContainer';

// Lazy-loaded page components for route-level code splitting
const MarketplacePage = lazy(() =>
  import('./pages/MarketplacePage').then((m) => ({ default: m.MarketplacePage }))
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const PdpPage = lazy(() =>
  import('./pages/PdpPage').then((m) => ({ default: m.PdpPage }))
);
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const PartnerDashboardPage = lazy(() =>
  import('./pages/PartnerDashboardPage').then((m) => ({ default: m.PartnerDashboardPage }))
);
const OwnerDashboardPage = lazy(() =>
  import('./pages/OwnerDashboardPage').then((m) => ({ default: m.OwnerDashboardPage }))
);
const PartnerStorefrontPage = lazy(() =>
  import('./pages/PartnerStorefrontPage').then((m) => ({ default: m.PartnerStorefrontPage }))
);

// Lazy-loaded overlay modals and slide-out drawers
const FlavorDrawer = lazy(() =>
  import('./components/FlavorDrawer').then((m) => ({ default: m.FlavorDrawer }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);

export const AppContent: React.FC = () => {
  const { currentView, selectedProduct, unresolvedProductSlug, shopsStatus, setCurrentView } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
      {/* Top Fixed Header */}
      <Header />

      {/* Main View Router with Suspense Boundary */}
      <main className="flex-1 w-full">
        <Suspense fallback={<PageSkeleton />}>
          {currentView === 'marketplace' && <MarketplacePage />}
          {currentView === 'catalog' && <CatalogPage />}
          {currentView === 'pdp' && !unresolvedProductSlug && <PdpPage key={selectedProduct.id} />}
          {currentView === 'pdp' && unresolvedProductSlug && (
            shopsStatus === 'loading' ? (
              <PageSkeleton />
            ) : (
              <div className="py-24 px-4 text-center space-y-4">
                <h1 className="font-condensed uppercase text-2xl sm:text-3xl text-black">
                  {shopsStatus === 'error' ? "This product couldn't be loaded" : 'This product is no longer available'}
                </h1>
                <button
                  onClick={() => setCurrentView('catalog')}
                  className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-white border border-black rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Browse all products
                </button>
              </div>
            )
          )}
          {currentView === 'account' && <AccountPage />}
          {currentView === 'checkout' && <CheckoutPage />}
          {currentView === 'partner-dashboard' && <PartnerDashboardPage />}
          {currentView === 'owner' && <OwnerDashboardPage />}
          {currentView === 'partner-storefront' && <PartnerStorefrontPage />}
        </Suspense>
      </main>

      {/* Global Interactive Drawers & Modals (deferred) */}
      <Suspense fallback={null}>
        <FlavorDrawer />
        <CartDrawer />
      </Suspense>

      {/* Toast Notification Container */}
      <ToastContainer />

      {/* Footer */}
      <Footer />
    </div>
  );
};
