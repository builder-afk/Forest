import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PARTNER_BRANDS } from '../data/partnerBrands';

/** Scrolling row of brands. Pauses on hover. */
export const StarBrandsSection: React.FC = () => {
  const { navigateToPartnerStore } = useApp();

  // Duplicate for seamless 0 -> -50% infinite marquee loop
  const loopedBrands = useMemo(() => [...PARTNER_BRANDS, ...PARTNER_BRANDS], []);

  return (
    <section className="w-full bg-white py-10 md:py-14 border-b border-neutral-200 relative overflow-hidden">

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6 px-4 md:px-6 relative z-10">
        <div className="flex items-center gap-3">
          <h3 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
            Popular Brands
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-neutral-700 font-medium">
          Save 15% to 30% with brand codes.
        </p>
      </div>

      {/* Brand Cards – Continuous Infinite Loop Marquee Strip */}
      <div className="w-full overflow-hidden relative z-10 py-2">
        <div className="animate-star-brands-marquee flex gap-4 md:gap-5 pr-4 md:pr-5">
          {loopedBrands.map((brand, idx) => (
            <button
              key={`${brand.id}-${idx}`}
              onClick={() => navigateToPartnerStore(brand.id)}
              className="flex flex-col items-center shrink-0 cursor-pointer group focus:outline-none"
            >
              {/* Tall Card with 2px Black Border & Shadow */}
              <div className="w-40 h-56 sm:w-44 sm:h-60 md:w-48 md:h-64 overflow-hidden relative border border-neutral-200 bg-white rounded-2xl transition-all duration-200">

                {/* Brand image */}
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />

                {/* Brand name banner at bottom */}
                <div className="absolute bottom-0 left-0 right-0 z-[2] p-2.5 bg-black border-t border-neutral-200">
                  <span className="text-xs text-white font-semibold block text-center truncate">
                    {brand.name}
                  </span>
                </div>

                {/* Discount badge at top-left: Yellow Brutal */}
                <div className="absolute top-2.5 left-2.5 z-[2]">
                  <span className="px-2 py-0.5 bg-lime-100 text-black text-xs font-semibold border border-lime-300 rounded-lg">
                    {brand.discountPercentage}% OFF
                  </span>
                </div>
              </div>

              {/* Discount label below card */}
              <span className="text-xs sm:text-sm text-black mt-2.5 text-center font-semibold group-hover:underline transition-colors">
                Save {brand.discountPercentage}% ({brand.code})
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
