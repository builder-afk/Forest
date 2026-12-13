import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { Product } from '../types';
import { ASSET_POWDER_PRODUCTS, ASSET_BAR_PRODUCTS, ASSET_DRINK_PRODUCTS, ASSET_OAT_PRODUCTS } from '../data/assetsProducts';

export const AssetCategoryShowcase: React.FC = () => {
  const {
    openFlavorDrawer,
    addToCart,
    isProductSaved,
    toggleSaveProduct,
    navigateToProduct,
    setSelectedCategoryFilter,
    setCurrentView
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<'all' | 'powders' | 'bars' | 'drinks' | 'oats'>('all');
  const [visibleCount, setVisibleCount] = useState<number>(12);

  // Memoized handlers
  const handleNavigate = (slug: string) => navigateToProduct(slug);
  const handleToggleSave = (id: string) => toggleSaveProduct(id);
  const handleOpenDrawer = (product: Product) => openFlavorDrawer(product);
  const handleAddToCart = (product: Product) => addToCart(product, product.flavors[0], product.sizes[0], 1);

  // Grouped assets
  const categories = [
    { key: 'all', label: 'All Products', icon: 'apps', count: 57 },
    { key: 'powders', label: 'Protein Powders', icon: 'grain', count: ASSET_POWDER_PRODUCTS.length },
    { key: 'bars', label: 'Protein Bars & Snacks', icon: 'nutrition', count: ASSET_BAR_PRODUCTS.length },
    { key: 'drinks', label: 'Drinks', icon: 'local_drink', count: ASSET_DRINK_PRODUCTS.length },
    { key: 'oats', label: 'High-Protein Oats', icon: 'breakfast_dining', count: ASSET_OAT_PRODUCTS.length }
  ] as const;

  // Filtered dataset
  const filteredProducts = React.useMemo(() => {
    switch (activeCategory) {
      case 'powders':
        return ASSET_POWDER_PRODUCTS;
      case 'bars':
        return ASSET_BAR_PRODUCTS;
      case 'drinks':
        return ASSET_DRINK_PRODUCTS;
      case 'oats':
        return ASSET_OAT_PRODUCTS;
      case 'all':
      default:
        return [
          ...ASSET_POWDER_PRODUCTS,
          ...ASSET_BAR_PRODUCTS,
          ...ASSET_DRINK_PRODUCTS,
          ...ASSET_OAT_PRODUCTS
        ];
    }
  }, [activeCategory]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const handleCategoryChange = (cat: 'all' | 'powders' | 'bars' | 'drinks' | 'oats') => {
    setActiveCategory(cat);
    setVisibleCount(12);
  };

  const handleViewInCatalog = () => {
    setSelectedCategoryFilter(activeCategory === 'all' ? 'all' : activeCategory);
    setCurrentView('catalog');
  };

  return (
    <section className="w-full bg-white py-12 md:py-16 border-b border-neutral-200">
      <div className="w-full">
        {/* Section Header with Accents */}
        <div className="px-4 md:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
              EXPLORE OUR PRODUCTS
            </h2>
            <ul className="text-xs sm:text-sm text-neutral-800 max-w-2xl mt-3 font-medium space-y-1">
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-black font-medium">check_circle</span>
                <span>Powders, bars, drinks and oats in one place.</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-black font-medium">savings</span>
                <span>Save 15% when you subscribe. Cancel any time.</span>
              </li>
            </ul>
          </div>

          <button
            onClick={handleViewInCatalog}
            className="self-start lg:self-auto px-5 py-3 bg-black hover:bg-neutral-800 text-white border border-black rounded-xl font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>See all products</span>
            <span className="material-symbols-outlined text-sm font-medium">arrow_forward</span>
          </button>
        </div>

        {/* Category Switcher Tabs: Buttons */}
        <div className="px-4 md:px-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => handleCategoryChange(cat.key)}
                className={`flex items-center gap-2 px-4 py-2.5 border border-neutral-200 rounded-xl font-semibold text-sm sm:text-sm tracking-wide transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-black text-lime-300'
                    : 'bg-white hover:bg-neutral-100 text-black'
                }`}
              >
                <span className="material-symbols-outlined text-base">{cat.icon}</span>
                <span>{cat.label}</span>
                <span
                  className={`px-2 py-0.5 border border-neutral-200 rounded-md text-xs font-semibold ${
                    isActive ? 'bg-black text-white' : 'bg-neutral-100 text-black'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Products Grid: Curved block cards with gap and curved shadows */}
        <div className="px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {displayedProducts.map((product: Product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSaved={isProductSaved(product.id)}
              onNavigate={handleNavigate}
              onToggleSave={handleToggleSave}
              onOpenDrawer={handleOpenDrawer}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* Show More / Load All Action Bar */}
        {visibleCount < filteredProducts.length && (
          <div className="mt-10 px-4 md:px-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setVisibleCount((prev) => Math.min(prev + 12, filteredProducts.length))}
              className="px-8 py-3.5 bg-black hover:bg-neutral-900 text-white border border-neutral-200 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">expand_more</span>
              <span>
                SHOW MORE ({filteredProducts.length - visibleCount} LEFT)
              </span>
            </button>

            <button
              onClick={() => setVisibleCount(filteredProducts.length)}
              className="px-6 py-3.5 bg-white hover:bg-neutral-100 text-black border border-neutral-200 rounded-xl font-semibold text-sm transition-all cursor-pointer"
            >
              SEE ALL {filteredProducts.length} PRODUCTS
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
