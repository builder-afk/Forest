import React, { memo } from 'react';
import { Product } from '../types';
import { OptimizedImage } from './OptimizedImage';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onNavigate: (slug: string) => void;
  onToggleSave: (id: string) => void;
  onOpenDrawer: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = memo(
  ({
    product,
    isSaved,
    onNavigate,
    onToggleSave,
    onOpenDrawer,
    onAddToCart,
    priority = false
  }) => {
    const discount =
      product.originalPrice && product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
      <div className="bg-white rounded-xl overflow-hidden flex flex-col border border-neutral-200 hover:border-neutral-400 transition-colors group min-w-0">
        <div className="relative h-64 overflow-hidden border-b border-neutral-200">
          <OptimizedImage
            src={product.image}
            alt={product.name}
            targetWidth={420}
            priority={priority}
            className="w-full h-full cursor-pointer group-hover:scale-105 transition-transform duration-300"
            onClick={() => onNavigate(product.slug)}
          />

          {product.badge && (
            <span className="absolute top-3 left-3 bg-black text-white text-xs px-2.5 py-1 font-medium rounded-md z-10">
              {product.badge}
            </span>
          )}

          <button
            onClick={() => onToggleSave(product.id)}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-colors z-10 cursor-pointer ${
              isSaved ? 'bg-[#E63946] text-white' : 'bg-neutral-100 hover:bg-neutral-200 text-black'
            }`}
            aria-label={isSaved ? 'Remove from saved products' : 'Save this product'}
          >
            <span className={`material-symbols-outlined text-xl ${isSaved ? 'material-symbols-fill' : ''}`}>favorite</span>
          </button>
        </div>

        <div className="p-4 flex-1 flex flex-col gap-3">
          <div className="flex-1">
            <h3
              onClick={() => onNavigate(product.slug)}
              className="text-base font-semibold text-black hover:underline cursor-pointer leading-snug line-clamp-2"
            >
              {product.name}
            </h3>
            <p className="text-sm text-neutral-600 line-clamp-1 mt-1">{product.subtitle}</p>

            <div className="flex items-center gap-2 text-sm mt-2.5">
              {product.reviewCount > 0 ? (
                <>
                  <span className="inline-flex items-center gap-1 bg-green-50 text-green-800 font-semibold px-2 py-0.5 rounded-md">
                    {product.rating}
                    <span className="text-amber-500" aria-hidden="true">★</span>
                  </span>
                  <span className="text-neutral-600">{product.reviewCount.toLocaleString('en-IN')} reviews</span>
                </>
              ) : (
                <span className="text-neutral-600">No reviews yet</span>
              )}
            </div>

            {parseFloat(product.macros.protein) > 0 && (
              <p className="text-sm text-neutral-600 mt-2">
                {product.macros.protein} protein
                {product.macros.sugar !== '—' && ` • ${product.macros.sugar} sugar`}
              </p>
            )}
          </div>

          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-condensed text-2xl leading-none">₹{Math.round(product.price).toLocaleString('en-IN')}</span>
            {discount > 0 && (
              <>
                <span className="text-sm text-neutral-500 line-through">
                  ₹{Math.round(product.originalPrice!).toLocaleString('en-IN')}
                </span>
                <span className="text-sm font-semibold text-green-700">{discount}% off</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenDrawer(product)}
              className="h-11 px-3 border border-neutral-300 hover:border-black rounded-lg text-sm font-medium cursor-pointer transition-colors"
            >
              Options
            </button>
            <button
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className="flex-1 h-11 px-3 bg-black hover:bg-neutral-800 text-white rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {product.inStock ? 'Add to cart' : 'Sold out'}
            </button>
          </div>
        </div>
      </div>
    );
  }
);

ProductCard.displayName = 'ProductCard';
