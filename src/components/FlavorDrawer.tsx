import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Flavor, SizeOption } from '../types';
import { canSubscribe, subscriptionPrice } from '../utils/pricing';

export const FlavorDrawer: React.FC = () => {
  const { isFlavorDrawerOpen, closeFlavorDrawer, flavorDrawerProduct, addToCart, openCart } = useApp();

  const product = flavorDrawerProduct;
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor | null>(null);
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isSubscription, setIsSubscription] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedFlavor(product.flavors[0]);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
      setIsSubscription(false);
    }
  }, [product]);

  if (!isFlavorDrawerOpen || !product || !selectedFlavor || !selectedSize) {
    return null;
  }

  const currentPrice = isSubscription
    ? subscriptionPrice(selectedSize.price)
    : selectedSize.price;

  const handleAddToCart = () => {
    addToCart(product, selectedFlavor, selectedSize, quantity, isSubscription);
    closeFlavorDrawer();
    openCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity"
        onClick={closeFlavorDrawer}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-100 border-l border-neutral-200 flex flex-col justify-between overflow-y-auto">
          {/* Header */}
          <div className="p-5 border-b border-neutral-200 bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-black font-semibold flex items-center gap-1.5 text-xs">
                <span className="material-symbols-outlined text-sm">tune</span>
                Choose your options
              </span>
              <button
                onClick={closeFlavorDrawer}
                className="w-9 h-9 flex items-center justify-center bg-white border border-neutral-200 rounded-xl text-black hover:bg-[#E63946] hover:text-white transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg font-medium">close</span>
              </button>
            </div>

            <div className="flex gap-4 items-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 object-contain bg-neutral-100 p-2 border border-neutral-200 rounded-xl"
              />
              <div>
                <h3 className="text-lg font-semibold text-black leading-snug">
                  {product.name}
                </h3>
                <p className="text-sm text-neutral-600 line-clamp-1 mt-0.5 font-medium">
                  {product.subtitle}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 bg-lime-100 text-black text-xs font-semibold border border-lime-300 rounded-lg">
                    {product.macros.protein} protein
                  </span>
                  <span className="px-2 py-0.5 bg-white text-black text-xs font-medium border border-neutral-200 rounded-lg">
                    {product.macros.sugar} sugar
                  </span>
                  <span className="px-2 py-0.5 bg-white text-black text-xs font-medium border border-neutral-200 rounded-lg">
                    {product.macros.calories} kcal
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Body Options */}
          <div className="p-5 space-y-6 flex-1">
            {/* 1. Flavor Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-black font-semibold text-xs">
                  Flavor
                </span>
              </div>

              <div className="space-y-2.5">
                {product.flavors.map((flavor) => {
                  const isSelected = selectedFlavor.id === flavor.id;
                  return (
                    <div
                      key={flavor.id}
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`p-3.5 border rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-white border-black ring-1 ring-black'
                          : 'bg-white/70 border-neutral-300 hover:border-black'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-4 h-4 flex-shrink-0 border border-neutral-200 rounded-full"
                            style={{ backgroundColor: flavor.color }}
                          />
                          <div>
                            <h4 className="text-sm font-semibold text-black">
                              {flavor.name}
                            </h4>
                            {flavor.notes && (
                              <p className="text-sm text-neutral-600 mt-0.5 font-medium">
                                {flavor.notes}
                              </p>
                            )}
                          </div>
                        </div>
                        {isSelected ? (
                          <span className="bg-lime-100 text-black text-xs px-2 py-0.5 font-semibold flex items-center gap-0.5 border border-lime-300 rounded-md">
                            <span className="material-symbols-outlined text-xs">check_circle</span>
                            Selected
                          </span>
                        ) : (
                          <span className="text-xs text-neutral-500 font-medium">
                            {flavor.inStock ? 'In stock' : 'Sold out'}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Size / Format Selection */}
            <div>
              <span className="text-black font-semibold block mb-3 text-xs">
                Size
              </span>
              <div className="grid grid-cols-2 gap-3">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize.id === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`p-3 border rounded-xl text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-black ring-1 ring-black bg-white'
                          : 'border-neutral-300 bg-white/60 hover:border-black'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-black">
                          {size.label}
                        </span>
                        {size.id === '5lb' && (
                          <span className="shrink-0 bg-green-50 text-green-700 text-xs font-semibold px-1.5 py-0.5 rounded-md">
                            Save 20%
                          </span>
                        )}
                      </div>
                      <div className="text-lg font-semibold text-black">
                        ₹{Math.round(size.price).toLocaleString('en-IN')}
                      </div>
                      {size.servings > 0 && (
                        <div className="text-xs text-neutral-600 font-medium">
                          {size.servings} Servings (₹{Math.round(size.pricePerServing).toLocaleString('en-IN')}/serving)
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Purchase Mode Toggle */}
            <div className="p-3.5 bg-white border border-neutral-200 rounded-2xl space-y-2">
              <label
                onClick={() => setIsSubscription(false)}
                className={`flex items-center justify-between p-2.5 border rounded-xl cursor-pointer transition-all ${
                  !isSubscription
                    ? 'bg-white border-black'
                    : 'border-transparent hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 border rounded-md flex items-center justify-center ${
                    !isSubscription ? 'border-black bg-black' : 'border-neutral-300'
                  }`}>
                    {!isSubscription && <div className="w-1.5 h-1.5 bg-white rounded-sm" />}
                  </div>
                  <span className="text-xs font-semibold text-black">
                    Buy Once
                  </span>
                </div>
                <span className="text-sm font-semibold text-black">
                  ₹{Math.round(selectedSize.price).toLocaleString('en-IN')}
                </span>
              </label>

              {canSubscribe(product) && <label
                onClick={() => setIsSubscription(true)}
                className={`flex items-center justify-between p-2.5 border rounded-xl cursor-pointer transition-all ${
                  isSubscription
                    ? 'bg-white border-black'
                    : 'border-transparent hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 border rounded-md flex items-center justify-center ${
                    isSubscription ? 'border-black bg-black' : 'border-neutral-300'
                  }`}>
                    {isSubscription && <div className="w-1.5 h-1.5 bg-white rounded-sm" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-black">
                        Subscribe & Save 15%
                      </span>
                      <span className="bg-lime-100 text-black text-xs font-semibold px-1.5 py-0.5 border border-lime-300 rounded-md">
                        Recommended
                      </span>
                    </div>
                    <span className="text-xs text-neutral-600 font-medium">Every 4 weeks. Skip or cancel any time</span>
                  </div>
                </div>
                <span className="text-sm font-semibold text-black">
                  ₹{subscriptionPrice(selectedSize.price).toLocaleString('en-IN')}
                </span>
              </label>}
            </div>

            {/* 4. Quantity Stepper */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-black font-semibold text-xs">
                Quantity
              </span>
              <div className="flex items-center border border-neutral-200 rounded-xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-black hover:bg-neutral-100 font-semibold transition-colors cursor-pointer border-r border-neutral-200"
                >
                  −
                </button>
                <span className="w-12 text-center text-sm font-semibold text-black">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-black hover:bg-neutral-100 font-semibold transition-colors cursor-pointer border-l border-neutral-200"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Footer Action Strip */}
          <div className="p-5 border-t border-neutral-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-neutral-600 font-medium block">
                  Total
                </span>
                <div className="text-2xl font-semibold text-black">
                  ₹{Math.round(currentPrice * quantity).toLocaleString('en-IN')}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-black flex items-center justify-end gap-1">
                  <span className="material-symbols-outlined text-sm">local_shipping</span>
                  Free shipping over ₹999
                </span>
                <span className="text-xs text-neutral-600 font-medium block">
                  30-day taste guarantee
                </span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="disabled:opacity-40 disabled:cursor-not-allowed w-full py-4 bg-black hover:bg-neutral-800 text-white border border-black rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
              <span>{product.inStock ? 'Add to cart' : 'Sold out'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
