import React, { useState, useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

export const CatalogPage: React.FC = () => {
  const {
    allProducts,
    navigateToProduct,
    openFlavorDrawer,
    addToCart,
    isProductSaved,
    toggleSaveProduct,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    setCurrentView
  } = useApp();

  const [sortOption, setSortOption] = useState<'potency' | 'rating' | 'price-low' | 'price-high'>('potency');
  const [selectedDietaryTags, setSelectedDietaryTags] = useState<string[]>([]);
  const [minProtein, setMinProtein] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(15000);

  const handleNavigate = useCallback((slug: string) => navigateToProduct(slug), [navigateToProduct]);
  const handleToggleSave = useCallback((id: string) => toggleSaveProduct(id), [toggleSaveProduct]);
  const handleOpenDrawer = useCallback((p: any) => openFlavorDrawer(p), [openFlavorDrawer]);
  const handleAddToCart = useCallback((p: any) => addToCart(p), [addToCart]);

  const toggleDietaryTag = (tag: string) => {
    setSelectedDietaryTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      if (selectedCategoryFilter !== 'all' && product.category !== selectedCategoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesSub = product.subtitle.toLowerCase().includes(q);
        const matchesTag = product.dietaryTags.some((t) => t.toLowerCase().includes(q));
        const matchesFlavor = product.flavors?.some((f) => f.name.toLowerCase().includes(q));
        const matchesShop = product.shop?.name.toLowerCase().includes(q);
        if (!matchesShop && !matchesName && !matchesSub && !matchesTag && !matchesFlavor) return false;
      }
      if (selectedDietaryTags.length > 0) {
        const hasAllTags = selectedDietaryTags.every((t) =>
          product.dietaryTags.some((dt) => dt.toLowerCase().includes(t.toLowerCase()))
        );
        if (!hasAllTags) return false;
      }
      const proteinNum = parseInt(product.macros.protein, 10) || 0;
      if (proteinNum < minProtein) return false;
      // The top of the slider means "no limit"
      if (maxPrice < 15000 && product.price > maxPrice) return false;
      return true;
    }).sort((a, b) => {
      if (sortOption === 'potency') return (parseInt(b.macros.protein, 10) || 0) - (parseInt(a.macros.protein, 10) || 0);
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [allProducts, selectedCategoryFilter, searchQuery, selectedDietaryTags, minProtein, maxPrice, sortOption]);

  const resetFilters = () => {
    setSelectedCategoryFilter('all');
    setSearchQuery('');
    setSelectedDietaryTags([]);
    setMinProtein(0);
    setMaxPrice(15000);
  };

  return (
    <div className="flex flex-col w-full bg-white">
      {/* Directory Header Section */}
      <section className="w-full bg-white py-8 md:py-12 px-4 md:px-6 border-b border-neutral-200">
        <div className="w-full flex flex-col gap-4">
          {/* Breadcrumb Bar */}
          <nav className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
            <button onClick={() => setCurrentView('marketplace')} className="hover:underline transition-colors cursor-pointer">
              Home
            </button>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-black font-semibold">All Products</span>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-black font-semibold">
              {filteredProducts.length} products
            </span>
          </nav>

          {/* Headline & Subtitle */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-4xl">
              <h1 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                ALL PRODUCTS
              </h1>
              <ul className="text-xs sm:text-sm text-neutral-800 mt-3 max-w-3xl font-medium space-y-1">
                <li>• Filter by category, protein, diet and price.</li>
                <li>• Free shipping over ₹999, with a 30-day taste guarantee.</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Main Catalog Workspace: Sidebar + Results Grid */}
      <div className="w-full px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Calibration Filters Sidebar */}
          <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0 flex flex-col gap-6 lg:sticky lg:top-44 bg-white p-5 border border-neutral-200 rounded-2xl">
            {/* Filter Header */}
            <div className="flex items-center justify-between border-b pb-3 border-neutral-200">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-black text-xl font-medium">tune</span>
                <h2 className="font-condensed uppercase text-xl text-black">
                  FILTERS
                </h2>
              </div>
              <button
                onClick={resetFilters}
                className="text-sm text-[#E63946] hover:underline font-semibold cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Category Groups */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-black font-semibold">
                Category
              </span>
              <div className="flex flex-col gap-1.5 text-xs">
                {[
                  { id: 'all', label: 'All Products', count: allProducts.length },
                  { id: 'powders', label: 'Protein Powders', count: allProducts.filter((p) => p.category === 'powders').length },
                  { id: 'drinks', label: 'Drinks', count: allProducts.filter((p) => p.category === 'drinks').length },
                  { id: 'bars', label: 'Protein Bars', count: allProducts.filter((p) => p.category === 'bars').length },
                  { id: 'snacks', label: 'Snacks', count: allProducts.filter((p) => p.category === 'snacks').length },
                  { id: 'oats', label: 'Oats', count: allProducts.filter((p) => p.category === 'oats').length },
                  { id: 'pre-workout', label: 'Pre-Workout & Creatine', count: allProducts.filter((p) => p.category === 'pre-workout').length }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategoryFilter(cat.id)}
                    className={`flex items-center justify-between p-2.5 transition-all cursor-pointer text-left font-medium border rounded-lg ${
                      selectedCategoryFilter === cat.id
                        ? 'bg-black text-white font-semibold border-black'
                        : 'bg-neutral-100 hover:bg-neutral-50 text-black border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-xs px-1.5 py-0.5 bg-white text-black border border-neutral-200 font-semibold rounded-lg">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Protein Target Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-black font-semibold">
                  Protein per serving
                </span>
                <span className="text-xs font-semibold text-black">
                  {minProtein > 0 ? `${minProtein}g or more` : 'Any'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                step="5"
                value={minProtein}
                onChange={(e) => setMinProtein(parseInt(e.target.value, 10))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neutral-600 font-medium">
                <span>0g</span>
                <span>15g</span>
                <span>20g</span>
                <span>25g</span>
                <span>30g</span>
              </div>
            </div>

            {/* Dietary Protocols Checkboxes */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-black font-semibold">
                Diet
              </span>
              <div className="space-y-1.5 text-xs">
                {[
                  'No Added Sugar',
                  'Gluten-Free',
                  'Lactose-Free',
                  'Vegan',
                  'Keto-Friendly'
                ].map((tag) => {
                  const isChecked = selectedDietaryTags.includes(tag);
                  return (
                    <label
                      key={tag}
                      className={`flex items-center gap-2.5 p-2 cursor-pointer transition-all font-medium border rounded-lg ${
                        isChecked ? 'bg-neutral-100 text-black border-neutral-200' : 'border-transparent hover:bg-neutral-100 hover:border-neutral-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDietaryTag(tag)}
                        className="w-4 h-4 accent-black cursor-pointer"
                      />
                      <span>{tag}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Price Slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-black font-semibold">
                  Max price
                </span>
                <span className="text-xs font-semibold text-black">
                  ₹{maxPrice.toLocaleString('en-IN')}{maxPrice === 15000 && '+'}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="15000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </aside>

          {/* Results Grid Workspace */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            {/* Sort & Filter Bar */}
            <div className="bg-white p-4 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-lg">
              <div className="flex items-center gap-2 text-xs text-black">
                <span className="text-base font-semibold text-black">
                  {filteredProducts.length}
                </span>
                <span className="font-medium">products found</span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <span className="text-xs text-neutral-600 font-semibold">
                  Sort by
                </span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="bg-neutral-100 text-black text-sm font-medium px-3 py-2 border border-neutral-200 focus:outline-none cursor-pointer rounded-lg"
                >
                  <option value="potency">Protein: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white p-12 border border-neutral-200 rounded-2xl text-center space-y-4">
                <span className="material-symbols-outlined text-4xl text-neutral-500">search_off</span>
                <h3 className="text-lg font-semibold text-black">
                  No products found
                </h3>
                <p className="text-sm text-neutral-600 max-w-sm mx-auto font-medium">
                  Try removing a filter or searching for something else.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-white border border-black rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-8">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5 sm:gap-6">
                  {filteredProducts.map((product) => (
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
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
