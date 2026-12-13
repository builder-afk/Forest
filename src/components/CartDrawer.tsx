import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FREE_SHIPPING_FROM, findPromo, promoCovers, rupees } from '../utils/pricing';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartTotal, promo, setPromo, pricing, showToast, setCurrentView } = useApp();
  const [promoCode, setPromoCode] = useState('');
  if (!isCartOpen) return null;

  const progressToFreeShipping = Math.min(100, (cartTotal / FREE_SHIPPING_FROM) * 100);
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_FROM - cartTotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findPromo(promoCode);
    if (!found) {
      showToast('Invalid promo code. Try FOREST25 for 25% off!', 'info');
      return;
    }
    if (!cart.some((item) => promoCovers(found, item))) {
      showToast(
        found.brand
          ? `${found.code} works on ${found.brand.name} products. Add one to your cart first.`
          : `${found.code} doesn't cover the products in your cart.`,
        'info'
      );
      return;
    }
    setPromo(found);
    setPromoCode('');
    showToast(`${found.percent}% off${found.brand ? ` ${found.brand.name} products` : ''} applied!`, 'volt');
  };

  const handleCheckout = () => {
    closeCart();
    setCurrentView('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-100 border-l border-neutral-200 flex flex-col justify-between">
          {/* Cart Header */}
          <div className="p-5 border-b border-neutral-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-lime-300 bg-black p-1.5 text-lg border border-neutral-200 rounded-lg">
                  shopping_cart
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-black tracking-tight">
                    Your cart
                  </h3>
                  <span className="text-xs text-neutral-600 font-medium">
                    {cart.length} {cart.length === 1 ? 'item' : 'items'} 
                  </span>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 flex items-center justify-center bg-white border border-neutral-200 text-black hover:bg-[#E63946] hover:text-white transition-colors cursor-pointer rounded-lg"
              >
                <span className="material-symbols-outlined text-lg font-medium">close</span>
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="mt-4 p-3 bg-neutral-100 border border-neutral-200 text-xs rounded-lg">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-medium text-black flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-black">local_shipping</span>
                  {amountToFreeShipping === 0 ? (
                    <span className="text-black font-semibold">You've got free shipping</span>
                  ) : (
                    <span>Add ₹{Math.round(amountToFreeShipping).toLocaleString('en-IN')} more for free shipping</span>
                  )}
                </span>
                <span className="font-semibold text-black">{Math.round(progressToFreeShipping)}%</span>
              </div>
              <div className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600 transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="p-5 overflow-y-auto flex-1 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-black border border-black mx-auto flex items-center justify-center text-white rounded-lg">
                  <span className="material-symbols-outlined text-3xl font-medium">shopping_bag</span>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-black">
                    Your cart is empty
                  </h4>
                  <p className="text-sm text-neutral-600 max-w-xs mx-auto mt-1 font-medium">
                    Add some protein powders, snacks or oats to get started.
                  </p>
                </div>
                <button
                  onClick={() => {
                    closeCart();
                    setCurrentView('catalog');
                  }}
                  className="px-6 py-2.5 bg-black hover:bg-neutral-800 text-white border border-black text-sm font-semibold cursor-pointer rounded-lg"
                >
                  Shop all products
                </button>
              </div>
            ) : (
              cart.map((item, index) => {
                return (
                  <div key={item.id} className="bg-white border border-neutral-200 p-3.5 flex gap-3.5 items-start rounded-lg">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-contain bg-neutral-100 border border-neutral-200 p-1 flex-shrink-0 rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-black leading-tight truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-500 hover:text-[#E63946] transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-xs text-neutral-600 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="w-2.5 h-2.5 inline-block border border-neutral-200 rounded-lg"
                            style={{ backgroundColor: item.flavor.color }}
                          />
                          {item.flavor.name}
                        </span>
                        <span>•</span>
                        <span className="font-semibold">{item.size.label}</span>
                      </div>

                      {item.isSubscription && (
                        <div className="mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 bg-lime-100 text-black text-xs font-semibold border border-lime-300 rounded-lg">
                          <span className="material-symbols-outlined text-xs">autorenew</span>
                          Subscription (Save 15%)
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        {/* Stepper */}
                        <div className="flex items-center border border-neutral-200 bg-white rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-black hover:bg-neutral-100 font-semibold text-sm cursor-pointer border-r border-neutral-200"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-black">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-black hover:bg-neutral-100 font-semibold text-sm cursor-pointer border-l border-neutral-200"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-sm font-semibold text-black">
                          {rupees(pricing.lines[index].total)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-neutral-200 bg-white space-y-4">
              {/* Promo Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo code (try FOREST25)"
                  aria-label="Promo code"
                  className="flex-1 px-3 py-2.5 bg-neutral-100 border border-neutral-200 rounded-lg text-xs font-mono focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-black hover:bg-neutral-800 text-white border border-neutral-200 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
                >
                  Apply
                </button>
              </form>

              {/* Cost Calculations */}
              <div className="space-y-1.5 text-xs text-neutral-600 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-black">{rupees(pricing.subtotal)}</span>
                </div>
                {promo && pricing.discount > 0 && (
                  <div className="flex justify-between text-black font-semibold">
                    <span>
                      {promo.code} ({promo.percent}% off{promo.brand && ` ${promo.brand.name}`}){' '}
                      <button
                        type="button"
                        onClick={() => setPromo(null)}
                        className="font-medium underline underline-offset-2 cursor-pointer"
                      >
                        Remove
                      </button>
                    </span>
                    <span>-{rupees(pricing.discount)}</span>
                  </div>
                )}
                {promo && cart.some((item) => !promoCovers(promo, item)) && (
                  <p>{promo.code} doesn't cover everything in your cart.</p>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{pricing.shipping === 0 ? <strong className="text-black font-semibold">Free</strong> : rupees(pricing.shipping)}</span>
                </div>
                <div className="border-t border-neutral-200 pt-2.5 flex justify-between text-base font-semibold text-black">
                  <span>Total</span>
                  <span>{rupees(pricing.total)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-black hover:bg-neutral-800 text-white border border-black rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">lock</span>
                <span>Checkout • {rupees(pricing.total)}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
