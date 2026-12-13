import React from 'react';
import { useApp } from '../context/AppContext';
import { toPartnerBrand } from '../utils/shopApi';

/** Home page row of shops run by sellers. Hidden until a shop has a live product. */
export const ShopsSection: React.FC = () => {
  const { shops, navigateToPartnerStore } = useApp();
  const openShops = shops.filter((s) => s.products.length > 0);
  if (openShops.length === 0) return null;

  return (
    <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 border-b border-neutral-200">
      <div className="flex items-center gap-3 mb-6">
        <h3 className="font-condensed uppercase text-3xl sm:text-4xl text-black">
          Shops on The Protein Forest
        </h3>
      </div>
      <div className="flex gap-4 md:gap-5 overflow-x-auto no-scrollbar pt-1 pb-2">
        {openShops.map((shop) => (
          <button
            key={shop.id}
            onClick={() => navigateToPartnerStore(shop.slug)}
            className="w-44 md:w-52 shrink-0 bg-white border border-neutral-200 rounded-2xl overflow-hidden text-left cursor-pointer transition-transform group"
          >
            <img
              src={toPartnerBrand(shop).image}
              alt=""
              loading="lazy"
              className={`w-full aspect-square border-b border-neutral-200 ${shop.logo ? 'object-contain' : 'object-cover'}`}
            />
            <span className="block p-3">
              <span className="block text-sm font-semibold text-black truncate group-hover:underline">
                {shop.name}
              </span>
              <span className="block text-xs font-medium text-neutral-600 mt-0.5">
                {shop.products.length} {shop.products.length === 1 ? 'product' : 'products'}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
