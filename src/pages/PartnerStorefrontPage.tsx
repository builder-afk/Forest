import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/mockData';
import { PARTNER_BRANDS, brandSells } from '../data/partnerBrands';
import { ProductCard } from '../components/ProductCard';
import { PageSkeleton } from '../components/SkeletonLoader';
import { SHOP_CATEGORIES, toPartnerBrand } from '../utils/shopApi';

export const PartnerStorefrontPage: React.FC = () => {
  const {
    shops,
    shopsStatus,
    allProducts,
    navigateToProduct,
    openFlavorDrawer,
    addToCart,
    showToast,
    toggleSaveProduct,
    isProductSaved,
    selectedPartnerSlug,
    setSelectedPartnerSlug
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('all');

  // A seller's shop, if the selected slug belongs to one; otherwise one of the built-in brands.
  const activeShop = shops.find((s) => s.slug === selectedPartnerSlug);
  const builtInBrand = PARTNER_BRANDS.find((b) => b.id === selectedPartnerSlug);
  const activeBrand = activeShop ? toPartnerBrand(activeShop) : builtInBrand;

  const switcherBrands = [
    ...shops.filter((s) => s.products.length > 0 || s.slug === selectedPartnerSlug).map(toPartnerBrand),
    ...PARTNER_BRANDS
  ];

  const handleBrandSelect = (slug: string) => {
    setSelectedPartnerSlug(slug);
    setActiveCategory('all');
  };

  const shopProducts = activeShop
    ? allProducts.filter((p) => p.shop?.slug === activeShop.slug)
    : PRODUCTS.filter((p) => builtInBrand && brandSells(builtInBrand, p));
  const categoryFilters = [
    { id: 'all', label: 'All Products' },
    ...SHOP_CATEGORIES.filter((c) => shopProducts.some((p) => p.category === c.id))
  ];
  const brandProducts = shopProducts.filter((p) => activeCategory === 'all' || p.category === activeCategory);

  const handleCopyCode = () => {
    if (!activeBrand) return;
    navigator.clipboard?.writeText(activeBrand.code);
    showToast(`Copied code ${activeBrand.code}`, 'volt');
  };

  // A shop link can be opened before the shops have loaded.
  if (!activeBrand && shopsStatus === 'loading') return <PageSkeleton />;

  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. Storefront Switcher & Directory Bar */}
      <section className="w-full bg-white pt-8 pb-6 border-b border-neutral-200">
        <div className="w-full px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-black font-semibold">
                  Shops &amp; Brands
                </span>
              </div>
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
                Storefronts
              </h2>
            </div>
            <div className="flex items-center gap-2 self-start md:self-auto text-xs flex-wrap">
              <span className="px-3.5 py-1.5 bg-white text-black border border-neutral-200 rounded-xl font-semibold">
                {switcherBrands.length} Storefronts
              </span>
            </div>
          </div>

          {/* Horizontal Brand Switcher Ribbon */}
          <div className="flex items-start gap-5 sm:gap-7 md:gap-8 overflow-x-auto pb-4 pt-3 no-scrollbar px-1">
            {switcherBrands.map((brand) => {
              const isSelected = activeBrand?.id === brand.id;
              return (
                <button
                  key={brand.id}
                  onClick={() => handleBrandSelect(brand.id)}
                  className="flex flex-col items-center group cursor-pointer shrink-0 transition-transform focus:outline-none"
                >
                  {/* Clean Image Container with 2px Black Border & Curved Corners */}
                  <div
                    className={`w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 border border-neutral-200 rounded-2xl overflow-hidden aspect-square transition-all duration-200 bg-white ${
                      isSelected
                        ? ' -translate-y-1'
                        : ''
                    }`}
                  >
                    {brand.image ? (
                      <img
                        src={brand.image}
                        alt=""
                        className={`w-full h-full object-center group-hover:scale-105 transition-transform duration-300 ${
                          shops.some((s) => s.slug === brand.id && s.logo) ? 'object-contain' : 'object-cover'
                        }`}
                        loading="lazy"
                      />
                    ) : (
                      <span className="w-full h-full flex items-center justify-center bg-black text-3xl font-semibold text-white">
                        {brand.icon}
                      </span>
                    )}
                  </div>

                  {/* Name Only Underneath */}
                  <span
                    className={`text-xs sm:text-sm text-center mt-2.5 max-w-[110px] sm:max-w-[130px] leading-snug transition-colors line-clamp-2 block ${
                      isSelected
                        ? 'text-black font-semibold'
                        : 'text-black font-medium group-hover:underline'
                    }`}
                  >
                    {brand.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {!activeBrand && (
        <div className="py-24 px-4 text-center">
          <h1 className="font-condensed uppercase text-2xl sm:text-3xl text-black">
            {shopsStatus === 'error' ? "This shop couldn't be loaded" : 'This shop could not be found'}
          </h1>
          <p className="mt-2 text-sm font-medium text-neutral-700">Choose another storefront above.</p>
        </div>
      )}

      {activeBrand && (
        <>
      {/* 2. Brand Hero Takeover Banner */}
      <section className="w-full px-4 md:px-6 py-8">
        <div className="relative bg-white text-black p-6 sm:p-10 border border-neutral-200 rounded-3xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <h1 className="font-condensed uppercase text-4xl sm:text-5xl text-black break-words">
              {activeBrand.name}
            </h1>

            {activeBrand.tag && (
              <p className="text-base sm:text-lg text-black font-semibold">{activeBrand.tag}</p>
            )}

            {activeBrand.bio && (
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium whitespace-pre-line break-words">
                {activeBrand.bio}
              </p>
            )}

            {activeShop && (
              <div className="flex items-center gap-x-5 gap-y-2 flex-wrap text-sm font-medium text-black">
                <span>
                  {shopProducts.length} {shopProducts.length === 1 ? 'product' : 'products'}
                </span>
                {activeShop.location && (
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">location_on</span>
                    {activeShop.location}
                  </span>
                )}
              </div>
            )}

            {/* Exclusive Promo Pill */}
            {activeBrand.code && <div className="p-3.5 bg-neutral-100 border border-neutral-200 rounded-2xl inline-flex items-center gap-3 flex-wrap">
              <span className="text-xs text-black font-semibold">
                {activeBrand.discountPercentage}% off {activeBrand.name} products:
              </span>
              <span className="font-mono text-sm font-semibold text-black">
                {activeBrand.code}
              </span>
              <button
                onClick={handleCopyCode}
                className="px-4 py-1.5 bg-black hover:bg-neutral-800 text-white border border-black text-sm font-semibold cursor-pointer transition-all rounded-xl"
              >
                Copy code
              </button>
            </div>}
          </div>
        </div>
      </section>

      {/* 4. Curated Product Showcase */}
      <section className="w-full px-4 md:px-6 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-condensed uppercase text-2xl sm:text-3xl text-black">
              Products from {activeBrand.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto text-xs flex-wrap">
            {categoryFilters.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 font-semibold cursor-pointer transition-all border border-neutral-200 rounded-xl ${
                  activeCategory === cat.id
                    ? 'bg-black text-white -translate-y-0.5'
                    : 'bg-white text-black hover:bg-neutral-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid: Standalone Curved Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {brandProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSaved={isProductSaved(product.id)}
              onNavigate={(slug) => navigateToProduct(slug)}
              onToggleSave={(id) => toggleSaveProduct(id)}
              onOpenDrawer={(p) => openFlavorDrawer(p)}
              onAddToCart={(p) => addToCart(p)}
            />
          ))}
          {brandProducts.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white border border-neutral-200 rounded-2xl">
              <span className="material-symbols-outlined text-4xl text-neutral-400 mb-2">inventory_2</span>
              <p className="text-sm font-semibold text-neutral-600">
                {activeShop && shopProducts.length === 0
                  ? 'This shop has no products on sale yet.'
                  : 'No products in this category.'}
              </p>
            </div>
          )}
        </div>
      </section>
        </>
      )}
    </div>
  );
};
