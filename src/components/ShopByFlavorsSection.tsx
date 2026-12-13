import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { SHOP_FLAVORS, ShopFlavor } from '../data/shopByFlavorsData';

export const ShopByFlavorsSection: React.FC = () => {
  const { setSearchQuery, setSelectedCategoryFilter, setCurrentView, showToast } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const handleFlavorClick = (flavor: ShopFlavor) => {
    setSearchQuery(flavor.searchTerm);
    setSelectedCategoryFilter('all');
    setCurrentView('catalog');
    showToast(`Showing products in ${flavor.name} flavor!`, 'volt');
  };

  return (
    <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200 relative">
      <div className="w-full">
        {/* ========================================================= */}
        {/* SECTION HEADER (Header) */}
        {/* ========================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
              SHOP BY FLAVOR
            </h2>
          </div>
          <ul className="text-xs sm:text-sm text-neutral-800 max-w-md font-medium space-y-1">
            <li className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-black font-medium">check_circle</span>
              <span>Tap a flavor to see matching products.</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-black font-medium">check_circle</span>
              <span>Don't like a flavor? Get a refund within 30 days.</span>
            </li>
          </ul>
        </div>

        {/* ========================================================= */}
        {/* HORIZONTAL SCROLLABLE FLAVOR CARDS WITH REAL PHOTOS */}
        {/* ========================================================= */}
        <div className="relative group/flavors">
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-neutral-200 rounded-full text-black flex items-center justify-center opacity-0 group-hover/flavors:opacity-100 transition-all cursor-pointer hover:bg-neutral-100"
            aria-label="Scroll left"
          >
            <span className="material-symbols-outlined text-2xl font-medium">
              chevron_left
            </span>
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-neutral-200 rounded-full text-black flex items-center justify-center opacity-0 group-hover/flavors:opacity-100 transition-all cursor-pointer hover:bg-neutral-100"
            aria-label="Scroll right"
          >
            <span className="material-symbols-outlined text-2xl font-medium">
              chevron_right
            </span>
          </button>

          {/* Cards Track */}
          <div
            ref={scrollRef}
            className="flex items-start gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3 px-1"
          >
            {SHOP_FLAVORS.map((flavor) => (
              <button
                key={flavor.id}
                onClick={() => handleFlavorClick(flavor)}
                className="w-36 sm:w-40 md:w-44 shrink-0 flex flex-col items-center group cursor-pointer focus:outline-none transition-transform"
                title={`${flavor.name}: ${flavor.description}`}
              >
                {/* Photographic Card Container with 2px Black Border */}
                <div className="w-full h-48 sm:h-52 md:h-56 overflow-hidden relative border border-neutral-200 bg-white rounded-2xl transition-all duration-200">
                  {/* Top Quality Badge */}
                  <div className="absolute top-2 left-2 z-10">
                    <span className="px-2 py-0.5 text-xs font-semibold bg-lime-100 text-black border border-lime-300 rounded-lg">
                      {flavor.tag}
                    </span>
                  </div>

                  {/* Actual Real Photographic Image */}
                  <img
                    src={flavor.image}
                    alt={flavor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Bottom Gradient overlay & Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-2.5 bg-black border-t border-neutral-200 text-center">
                    <span className="text-xs font-semibold text-white block truncate">
                      {flavor.name}
                    </span>
                  </div>
                </div>

                {/* Subtitle label */}
                <span className="text-xs font-medium text-neutral-600 mt-2 text-center group-hover:underline transition-colors">
                  {flavor.description}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
