import React, { useState, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { OptimizedImage } from '../components/OptimizedImage';
import { HealthToStartSection } from '../components/HealthToStartSection';
import { ShopsSection } from '../components/ShopsSection';
import { StarBrandsSection } from '../components/StarBrandsSection';
import { BrandSpotlightSection } from '../components/BrandSpotlightSection';
import { SUPER_YOU_SPOTLIGHT, YOGA_BAR_SPOTLIGHT } from '../data/brandSpotlightData';
import { ShopByFlavorsSection } from '../components/ShopByFlavorsSection';
import { AssetCategoryShowcase } from '../components/AssetCategoryShowcase';
import { HeroCarousel } from '../components/HeroCarousel';

export const MarketplacePage: React.FC = () => {
  const {
    navigateToProduct,
    openFlavorDrawer,
    setCurrentView,
    setSelectedCategoryFilter,
    addToCart,
    isProductSaved,
    toggleSaveProduct
  } = useApp();

  const [powderTab, setPowderTab] = useState<'all' | 'whey' | 'clear' | 'plant'>('all');

  const handleNavigate = useCallback((slug: string) => navigateToProduct(slug), [navigateToProduct]);
  const handleToggleSave = useCallback((id: string) => toggleSaveProduct(id), [toggleSaveProduct]);
  const handleOpenDrawer = useCallback((p: any) => openFlavorDrawer(p), [openFlavorDrawer]);
  const handleAddToCart = useCallback((p: any) => addToCart(p), [addToCart]);

  const flagshipPowders = PRODUCTS.filter((p) => p.category === 'powders').filter((p) => {
    if (powderTab === 'all') return true;
    if (powderTab === 'whey') return p.id.includes('whey');
    if (powderTab === 'clear') return p.id.includes('clear');
    if (powderTab === 'plant') return p.id.includes('plant');
    return true;
  });

  const snackProducts = PRODUCTS.filter((p) => p.category === 'bars' || p.category === 'snacks');
  const oatProducts = PRODUCTS.filter((p) => p.category === 'oats');
  const drinkProducts = PRODUCTS.filter((p) => p.category === 'drinks');

  return (
    <div className="flex flex-col w-full bg-white">
      {/* ========================================================= */}
      {/* SECTION 1: HERO SHOWCASE CAROUSEL (LOOPING) */}
      {/* ========================================================= */}
      <HeroCarousel />

      {/* ========================================================= */}
      {/* SECTION 1.5: HEALTH TO START WITH – Category Discovery Cards */}
      {/* ========================================================= */}
      <HealthToStartSection />

      {/* ========================================================= */}
      {/* SECTION 1.6: STAR BRANDS OF THE SEASON */}
      {/* ========================================================= */}
      <StarBrandsSection />

      {/* Shops run by sellers */}
      <ShopsSection />

      {/* ========================================================= */}
      {/* BRAND IDENTITY SPOTLIGHT: YOGA BAR (banner1.png) */}
      {/* ========================================================= */}
      <BrandSpotlightSection spotlight={YOGA_BAR_SPOTLIGHT} />

      {/* ========================================================= */}
      {/* BRAND IDENTITY SPOTLIGHT: SUPER YOU (banner2.png) */}
      {/* ========================================================= */}
      <BrandSpotlightSection spotlight={SUPER_YOU_SPOTLIGHT} />

      {/* ========================================================= */}
      {/* SHOP BY FLAVORS (12 Flavors) */}
      {/* ========================================================= */}
      <ShopByFlavorsSection />

      {/* ========================================================= */}
      {/* CURATED ASSET VAULT (Category-wise products) */}
      {/* ========================================================= */}
      <AssetCategoryShowcase />

      {/* ========================================================= */}
      {/* SECTION 2: QUICK CATEGORY GATEWAY (5 Athletic Cards) */}
      {/* ========================================================= */}
      <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                SHOP BY CATEGORY
              </h2>
            </div>
            <ul className="text-xs sm:text-sm text-neutral-800 max-w-md font-medium space-y-1">
              <li>• Find products by protein, price and diet.</li>
              <li>• Free shipping over ₹999, with a 30-day taste guarantee.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
            {/* Card 1 */}
            <div
              onClick={() => {
                setSelectedCategoryFilter('powders');
                setCurrentView('catalog');
              }}
              className="group bg-white border border-neutral-200 rounded-2xl transition-all duration-200 flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="h-52 bg-neutral-100 border-b border-neutral-200 relative overflow-hidden flex items-center justify-center p-3">
                <OptimizedImage
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  alt="Protein Powders"
                  src={PRODUCTS[0].image}
                  targetWidth={360}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm text-black font-semibold leading-tight">
                    Protein Powders
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1 font-medium line-clamp-2">
                    Whey and plant protein powders for shakes and smoothies.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold text-black">
                  <span>Shop powders</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              onClick={() => {
                setSelectedCategoryFilter('bars');
                setCurrentView('catalog');
              }}
              className="group bg-white border border-neutral-200 rounded-2xl transition-all duration-200 flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="h-52 bg-neutral-100 border-b border-neutral-200 relative overflow-hidden flex items-center justify-center p-3">
                <OptimizedImage
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  alt="Protein Bars"
                  src={PRODUCTS.find((p) => p.id === 'triple-crunch-bars')?.image || ''}
                  targetWidth={360}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm text-black font-semibold leading-tight">
                    Protein Bars
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1 font-medium line-clamp-2">
                    Crunchy, chocolatey bars for when you need a quick bite.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold text-black">
                  <span>Shop bars</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div
              onClick={() => {
                setSelectedCategoryFilter('snacks');
                setCurrentView('catalog');
              }}
              className="group bg-white border border-neutral-200 rounded-2xl transition-all duration-200 flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="h-52 bg-neutral-100 border-b border-neutral-200 relative overflow-hidden flex items-center justify-center p-3">
                <OptimizedImage
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  alt="Protein Snacks"
                  src={PRODUCTS.find((p) => p.id === 'popped-protein-chips')?.image || ''}
                  targetWidth={360}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm text-black font-semibold leading-tight">
                    Protein Snacks
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1 font-medium line-clamp-2">
                    Chips, cookies and nut bites with extra protein.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold text-black">
                  <span>Shop snacks</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div
              onClick={() => {
                setSelectedCategoryFilter('oats');
                setCurrentView('catalog');
              }}
              className="group bg-white border border-neutral-200 rounded-2xl transition-all duration-200 flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="h-52 bg-neutral-100 border-b border-neutral-200 relative overflow-hidden flex items-center justify-center p-3">
                <OptimizedImage
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  alt="Protein Oats"
                  src={PRODUCTS.find((p) => p.id === 'overnight-power-oats')?.image || ''}
                  targetWidth={360}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm text-black font-semibold leading-tight">
                    Protein Oats
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1 font-medium line-clamp-2">
                    Filling oats with added protein, chia and flaxseeds.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold text-black">
                  <span>Shop oats</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>

            {/* Card 5 - Performance Drinks */}
            <div
              onClick={() => {
                setSelectedCategoryFilter('drinks');
                setCurrentView('catalog');
              }}
              className="group bg-white border border-neutral-200 rounded-2xl transition-all duration-200 flex flex-col cursor-pointer overflow-hidden"
            >
              <div className="h-52 bg-neutral-100 border-b border-neutral-200 relative overflow-hidden flex items-center justify-center p-3">
                <OptimizedImage
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  alt="Drinks"
                  src="/images/products/apex-energy-drink.jpg"
                  targetWidth={360}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm text-black font-semibold leading-tight">
                    Drinks
                  </h3>
                  <p className="text-sm text-neutral-600 mt-1 font-medium line-clamp-2">
                    Protein shakes, energy drinks and probiotic drinks.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold text-black">
                  <span>Shop drinks</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: FLAGSHIP POWDERS & ISOLATES */}
      {/* ========================================================= */}
      <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200">
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                PROTEIN POWDERS
              </h2>
            </div>

            {/* Filter Chips Tabs – Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Powders' },
                { id: 'whey', label: 'Whey' },
                { id: 'clear', label: 'Clear Whey' },
                { id: 'plant', label: 'Plant Protein' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPowderTab(tab.id as any)}
                  className={`px-4 py-2 text-sm font-semibold border border-neutral-200 rounded-xl transition-all cursor-pointer ${
                    powderTab === tab.id
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-neutral-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid: Curved block cards with gap and curved shadows */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {flagshipPowders.map((product) => (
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
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: PROTEIN BARS & ON-THE-GO SNACKS */}
      {/* ========================================================= */}
      <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                PROTEIN BARS &amp; SNACKS
              </h2>
            </div>
            <button
              onClick={() => {
                setSelectedCategoryFilter('bars');
                setCurrentView('catalog');
              }}
              className="px-4 py-2 bg-white hover:bg-neutral-100 text-black border border-neutral-200 rounded-xl text-sm font-semibold transition-all cursor-pointer self-start md:self-auto"
            >
              See all bars →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {snackProducts.slice(0, 8).map((product) => (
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
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: SUPERCHARGED OATS & BREAKFAST */}
      {/* ========================================================= */}
      <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                PROTEIN OATS FOR BREAKFAST
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {oatProducts.map((product) => (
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
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: FUNCTIONAL & ENERGY BEVERAGES */}
      {/* ========================================================= */}
      <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                SHAKES &amp; DRINKS
              </h2>
            </div>
            <button
              onClick={() => {
                setSelectedCategoryFilter('drinks');
                setCurrentView('catalog');
              }}
              className="px-4 py-2 bg-white hover:bg-neutral-100 text-black border border-neutral-200 rounded-xl text-sm font-semibold transition-all cursor-pointer self-start md:self-auto flex items-center gap-1.5"
            >
              <span>See all {drinkProducts.length} drinks</span>
              <span className="material-symbols-outlined text-sm font-medium">arrow_forward</span>
            </button>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {drinkProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={isProductSaved(product.id)}
                onToggleSave={handleToggleSave}
                onOpenDrawer={handleOpenDrawer}
                onAddToCart={handleAddToCart}
                onNavigate={handleNavigate}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
