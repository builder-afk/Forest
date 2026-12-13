import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { HEALTH_ROW_1, HEALTH_ROW_2, type HealthCategory } from '../data/healthToStartWith';

/**
 * Category Row
 * Crisp 2px black borders, hard drop shadows, beige canvas, stark typography.
 */
const CategoryRow: React.FC<{
  title: string;
  subtitle: string;
  items: HealthCategory[];
  onCardClick: (filter: string) => void;
}> = ({ title, subtitle, items, onCardClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-4">
      {/* Row Title with Accent */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h3 className="font-condensed uppercase text-2xl sm:text-3xl text-black">
            {title}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-neutral-700 font-medium">
          {subtitle}
        </p>
      </div>

      {/* Scrollable Track With Arrows */}
      <div className="relative group/row">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-neutral-200 rounded-full text-black flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-all cursor-pointer hover:bg-neutral-100"
          aria-label="Scroll left"
        >
          <span className="material-symbols-outlined text-2xl font-medium">chevron_left</span>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-neutral-200 rounded-full text-black flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-all cursor-pointer hover:bg-neutral-100"
          aria-label="Scroll right"
        >
          <span className="material-symbols-outlined text-2xl font-medium">chevron_right</span>
        </button>

        {/* Cards Row */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-5 overflow-x-auto no-scrollbar scroll-smooth pb-3 px-1"
        >
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onCardClick(item.catalogFilter || 'all')}
              className="flex flex-col items-center shrink-0 cursor-pointer group focus:outline-none"
            >
              {/* Card Image – Rounded with 2px solid border */}
              <div className="w-36 h-44 sm:w-40 sm:h-48 md:w-44 md:h-52 overflow-hidden bg-white border border-neutral-200 rounded-2xl transition-all duration-200 relative">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>

              {/* Category Label */}
              <span className="text-xs sm:text-sm font-semibold text-black mt-2.5 text-center group-hover:underline transition-colors">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 *"Health to Start With" + "Stronger Days Start Here" dual-row section.
 */
export const HealthToStartSection: React.FC = () => {
  const { setSelectedCategoryFilter, setCurrentView } = useApp();

  const handleCardClick = (filter: string) => {
    setSelectedCategoryFilter(filter);
    setCurrentView('catalog');
  };

  return (
    <section className="w-full bg-white py-10 md:py-14 px-4 md:px-6 space-y-10 border-b border-neutral-200">
      <CategoryRow
        title="Everyday Health"
        subtitle="Multivitamins, omega-3 and probiotics for your daily routine."
        items={HEALTH_ROW_1}
        onCardClick={handleCardClick}
      />
      <CategoryRow
        title="High Protein"
        subtitle="Powders, oats and bars to help you get enough protein."
        items={HEALTH_ROW_2}
        onCardClick={handleCardClick}
      />
    </section>
  );
};
