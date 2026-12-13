import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { BrandSpotlight, SpotlightProduct } from '../data/brandSpotlightData';

interface BrandSpotlightSectionProps {
  spotlight: BrandSpotlight;
}

export const BrandSpotlightSection: React.FC<BrandSpotlightSectionProps> = ({ spotlight }) => {
  const { addToCart, navigateToProduct, setSelectedCategoryFilter, setCurrentView } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.65;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const handleExploreBrand = () => {
    setSelectedCategoryFilter('all');
    setCurrentView('catalog');
  };

  const handleShopNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      handleExploreBrand();
    }
  };

  const isYogaBar = spotlight.id === 'yoga-bar';

  return (
    <section
      className="w-full bg-white border-b border-neutral-200"
    >

      <div className="w-full transition-all relative z-10">
        {/* ========================================================= */}
        {/* 1. OFFICIAL CAMPAIGN BANNER (banner1.png / banner2.png) */}
        {/* ========================================================= */}
        <div
          onClick={handleExploreBrand}
          className="w-full overflow-hidden border-b border-neutral-200 group cursor-pointer relative"
        >
          <img
            src={spotlight.bannerImage}
            alt={`${spotlight.brandName} Campaign Banner`}
            className="w-full h-auto object-cover object-center group-hover:scale-[1.01] transition-transform duration-300"
            loading="lazy"
          />

          {/* "SHOP NOW" CTA Button */}
          <button
            onClick={handleShopNow}
            className={`absolute z-20 font-semibold transition-all duration-150 flex items-center gap-1.5 sm:gap-2 cursor-pointer border border-neutral-200 rounded-xl ${
              isYogaBar
                ? 'bottom-3 sm:bottom-6 md:bottom-8 lg:bottom-10 right-3 sm:right-6 md:right-8 lg:right-10 px-3.5 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm md:text-base bg-black text-white'
                : 'bottom-3 sm:bottom-6 md:bottom-8 lg:bottom-10 left-3 sm:left-6 md:left-10 lg:left-14 px-3.5 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm md:text-base bg-[#E63946] text-white'
            }`}
            title={`Shop all ${spotlight.brandName} products`}
          >
            <span className="material-symbols-outlined text-sm sm:text-base md:text-lg">
              {isYogaBar ? 'verified' : 'bolt'}
            </span>
            <span>Shop now</span>
            <span className="material-symbols-outlined text-sm sm:text-base md:text-lg">
              arrow_forward
            </span>
          </button>
        </div>

        {/* ========================================================= */}
        {/* 2. SECTION SUBHEADER WITH BRUTAL IDENTITY & LINK */}
        {/* ========================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-4 md:px-6 pt-4 sm:pt-5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-condensed uppercase text-2xl sm:text-3xl text-black">
              {spotlight.brandName.toUpperCase()} BESTSELLERS
            </h3>
          </div>

          <button
            onClick={handleExploreBrand}
            className="self-start sm:self-auto text-sm font-semibold flex items-center gap-1.5 transition-all cursor-pointer px-3.5 py-2 border border-neutral-200 rounded-xl bg-white hover:bg-neutral-100 text-black"
          >
            <span>See all products</span>
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Scannable Brand Proof & Risk-Reduction Bar */}
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-4 md:px-6 pb-4 text-xs font-medium text-neutral-800">
          {spotlight.highlights.slice(0, 3).map((point, idx) => (
            <li key={idx} className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-black font-medium">check_circle</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* ========================================================= */}
        {/* 3. PRODUCT CAROUSEL WITH BRUTALIST CARDS */}
        {/* ========================================================= */}
        <div className="relative group/carousel px-4 md:px-6 pb-6 sm:pb-8">
          {/* Left Scroll Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-neutral-200 rounded-full text-black flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all cursor-pointer hover:bg-neutral-100"
            aria-label="Scroll left"
          >
            <span className="material-symbols-outlined text-2xl font-medium">
              chevron_left
            </span>
          </button>

          {/* Right Scroll Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-neutral-200 rounded-full text-black flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all cursor-pointer hover:bg-neutral-100"
            aria-label="Scroll right"
          >
            <span className="material-symbols-outlined text-2xl font-medium">
              chevron_right
            </span>
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollRef}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth py-1 px-1"
          >
            {spotlight.products.map((item: SpotlightProduct) => (
              <div
                key={item.id}
                onClick={() => navigateToProduct(item.slug)}
                className="w-[230px] sm:w-[250px] md:w-[260px] shrink-0 bg-white border border-neutral-200 rounded-2xl flex flex-col justify-between transition-all duration-200 group/card text-black relative overflow-hidden cursor-pointer"
              >

                {/* Full-Bleed Product Image Stage */}
                <div
                  onClick={() => navigateToProduct(item.slug)}
                  className="relative w-full h-44 sm:h-48 overflow-hidden cursor-pointer bg-neutral-100 border-b border-neutral-200"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Badges Overlaid Directly on Image */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10 pointer-events-none">
                    {/* Left Brand Badge */}
                    <div>
                      {item.badgeType === 'new' && (
                        <span className="px-2 py-0.5 text-xs font-semibold flex items-center gap-1 border border-black rounded-lg bg-black text-white">
                          ✦ New
                        </span>
                      )}
                      {item.badgeType === 'bestseller' && (
                        <span className="px-2 py-0.5 text-xs font-semibold flex items-center gap-1 rounded-md bg-black text-white">
                          ★ Bestseller
                        </span>
                      )}
                    </div>

                    {/* Right Protein Yield Tag */}
                    <span className="text-xs font-semibold px-2 py-0.5 border border-neutral-200 rounded-lg text-black bg-white">
                      {item.proteinYield}
                    </span>
                  </div>
                </div>

                {/* Product Details Block */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    {/* Star Rating Row */}
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <span className="px-1.5 py-0.5 rounded-md bg-green-50 text-green-800 font-semibold text-xs flex items-center gap-0.5">
                        {item.rating} <span className="text-amber-500">★</span>
                      </span>
                      <span className="text-neutral-500 text-xs font-medium">
                        ({item.reviewCount.toLocaleString('en-IN')})
                      </span>
                    </div>

                    {/* Product Title */}
                    <h3
                      onClick={() => navigateToProduct(item.slug)}
                      className="text-sm sm:text-sm font-semibold text-black line-clamp-2 leading-snug transition-colors cursor-pointer min-h-[36px] hover:underline"
                      title={item.name}
                    >
                      {item.name}
                    </h3>

                    {/* Pricing Block */}
                    <div className="pt-0.5 flex items-baseline gap-2 flex-wrap">
                      <span className="text-lg font-semibold text-black">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-neutral-500 line-through font-medium">
                        ₹{item.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-semibold px-1.5 py-0.5 bg-green-50 text-green-700 border border-neutral-200 rounded-lg">
                        {item.discountPercentage}% OFF
                      </span>
                    </div>

                    {/* Delivery Estimate */}
                    <div className="flex items-center gap-1 text-xs text-neutral-700 font-medium">
                      <span className="material-symbols-outlined text-sm text-black">
                        local_shipping
                      </span>
                      <span>{item.deliveryEstimate}</span>
                    </div>
                  </div>

                  {/* Add To Cart Button */}
                  <div className="mt-3 pt-2.5 border-t border-neutral-200">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(item.fullProduct);
                      }}
                      className="w-full py-2.5 bg-black hover:bg-neutral-800 text-white border border-black rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-sm">
                        shopping_bag
                      </span>
                      <span>Add to cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
