import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { rupees } from '../utils/pricing';
import { useDebounce } from '../hooks/useDebounce';

export const Header: React.FC = () => {
  const {
    currentView,
    account,
    accountStatus,
    setCurrentView,
    cartCount,
    cartTotal,
    openCart,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter
  } = useApp();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const debouncedSearch = useDebounce(localSearch, 300);

  // Sync debounced search to context
  useEffect(() => {
    setSearchQuery(debouncedSearch);
  }, [debouncedSearch, setSearchQuery]);

  // Empty the box when the search is cleared elsewhere, such as by a footer link
  useEffect(() => {
    if (!searchQuery) setLocalSearch('');
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setSearchQuery(localSearch);
      setCurrentView('catalog');
    }
  };

  const navLink = (active: boolean) =>
    `h-12 border-b-2 text-sm font-medium cursor-pointer transition-colors ${
      active ? 'border-black text-black' : 'border-transparent text-neutral-600 hover:text-black'
    }`;

  const quickSearch = (term: string) => {
    setLocalSearch(term);
    setSearchQuery(term);
    setCurrentView('catalog');
  };

  const handleCategoryClick = (categoryKey: string) => {
    setLocalSearch('');
    setSearchQuery('');
    setSelectedCategoryFilter(categoryKey);
    setCurrentView('catalog');
  };

  return (
    <header className="relative w-full z-50">
      {/* Offer strip */}
      <div className="bg-lime-100 text-black py-2 px-4 md:px-8 flex items-center justify-between text-xs sm:text-sm font-medium">
        <p className="mx-auto text-center">
          25% off with code <strong className="font-semibold">FOREST25</strong> • Free shipping over ₹999
        </p>
        <div className="hidden lg:flex items-center gap-5">
          {account?.isOwner && (
            <button onClick={() => setCurrentView('owner')} className="font-semibold hover:underline cursor-pointer">
              Owner dashboard
            </button>
          )}
          <button onClick={() => setCurrentView('account')} className="hover:underline cursor-pointer">
            My account
          </button>
          <button onClick={() => setCurrentView('partner-dashboard')} className="hover:underline cursor-pointer">
            Sell with us
          </button>
        </div>
      </div>

      {/* Logo, search, account and cart */}
      <div className="bg-black text-white">
        <div className="w-full px-4 md:px-8 h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => setCurrentView('marketplace')}
            className="shrink-0 cursor-pointer"
            aria-label="The Protein Forest home"
          >
            <img
              src="/images/brand/the-protein-forest-logo.png"
              alt="The Protein Forest"
              className="h-14 w-auto object-contain rounded-lg"
            />
          </button>

          <form onSubmit={handleSearchSubmit} className="hidden md:flex relative flex-1 max-w-2xl mx-4 items-center">
            <span className="material-symbols-outlined absolute left-4 text-neutral-500 text-xl pointer-events-none">
              search
            </span>
            <input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full h-12 pl-12 pr-40 bg-white text-black text-base placeholder:text-neutral-500 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              placeholder="Search for protein"
              aria-label="Search products"
              type="text"
            />
            <div className="absolute right-2 flex items-center gap-1.5">
              {['Whey', 'Creatine'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => quickSearch(term)}
                  className="px-2.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-md text-black text-xs font-medium cursor-pointer transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </form>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={() => setCurrentView('account')}
              className="flex items-center gap-2 h-11 px-2 sm:px-3 rounded-lg hover:bg-neutral-800 cursor-pointer transition-colors"
              aria-label={account ? 'My account' : 'Log in or sign up'}
            >
              <span className="material-symbols-outlined text-2xl">account_circle</span>
              <span className={`font-medium text-sm max-w-32 truncate ${account ? 'hidden sm:inline' : ''}`}>
                {account ? account.name.split(' ')[0] : accountStatus === 'loading' ? '' : 'Log in'}
              </span>
            </button>

            <button
              onClick={openCart}
              className="flex items-center gap-3 h-11 px-3 rounded-lg hover:bg-neutral-800 cursor-pointer transition-colors"
              aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <span className="relative flex items-center">
                <span className="material-symbols-outlined text-2xl">shopping_cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-lime-300 text-black rounded-full min-w-5 h-5 px-1 flex items-center justify-center text-xs font-semibold">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline font-medium text-sm">{rupees(cartTotal)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category links */}
      <nav className="bg-white border-b border-neutral-200 px-4 md:px-8 flex items-center gap-6 lg:gap-8 overflow-x-auto no-scrollbar whitespace-nowrap">
        <button onClick={() => setCurrentView('marketplace')} className={navLink(currentView === 'marketplace')}>
          Home
        </button>
        {[
          ['powders', 'Protein Powders'],
          ['bars', 'Protein Bars'],
          ['snacks', 'Snacks'],
          ['drinks', 'Drinks'],
          ['oats', 'Oats'],
          ['pre-workout', 'Pre-Workout & Creatine'],
          ['all', 'All Products']
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => handleCategoryClick(id)}
            className={navLink(currentView === 'catalog' && selectedCategoryFilter === id)}
          >
            {label}
          </button>
        ))}
        <button onClick={() => setCurrentView('partner-storefront')} className={navLink(currentView === 'partner-storefront')}>
          Shops &amp; Brands
        </button>
      </nav>
    </header>
  );
};
