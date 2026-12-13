import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Flavor, SizeOption, Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { OptimizedImage } from '../components/OptimizedImage';
import { getFlavorImage } from '../utils/flavorImages';
import { canSubscribe, rupees, subscriptionPrice } from '../utils/pricing';

const percentOff = (price: number, mrp?: number) => (mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);

export const PdpPage: React.FC = () => {
  const {
    selectedProduct,
    allProducts,
    navigateToPartnerStore,
    addToCart,
    openCart,
    openFlavorDrawer,
    navigateToProduct,
    isProductSaved,
    toggleSaveProduct,
    showToast,
    setCurrentView,
    setSearchQuery,
    setSelectedCategoryFilter
  } = useApp();

  const product = selectedProduct;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(product.flavors[0]);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      if (product.flavors && product.flavors.length > 0) {
        setSelectedFlavor(product.flavors[0]);
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      setQuantity(1);
      setPincode('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product.id]);

  const isSaved = isProductSaved(product.id);

  const images = [...new Set(product.galleryImages.filter(Boolean))];
  if (images.length === 0) images.push(product.image);
  const showImage = (index: number) => {
    const next = (index + images.length) % images.length;
    setActiveImageIndex(next);
    const strip = thumbsRef.current;
    const thumb = strip?.children[next] as HTMLElement | undefined;
    if (strip && thumb) strip.scrollTo({ left: thumb.offsetLeft - strip.offsetLeft, behavior: 'smooth' });
  };

  // Products without per-size MRPs only have one size, so the product's MRP applies to it.
  const mrpOf = (size: SizeOption) =>
    size.originalPrice || (product.sizes.length === 1 ? product.originalPrice : undefined);
  const mrp = mrpOf(selectedSize);
  const discount = percentOff(selectedSize.price, mrp);

  const hasFlavors = product.flavors.length > 1 || product.flavors[0].name !== 'Standard';
  const hasSizes = product.sizes.length > 1 || !/^standard/i.test(selectedSize.label);
  const isTub = product.category === 'powders' || product.category === 'pre-workout';

  // "Apex Pro Whey Protein | Dutch Cocoa | 5 lbs", leaving out anything the name already says
  const title = [
    product.name,
    selectedFlavor.name,
    product.slug.startsWith('assorted') ? '' : selectedSize.weight
  ]
    .filter(
      (part, idx) =>
        idx === 0 ||
        (part && !/^(standard|original|assorted)$/i.test(part) && !product.name.toLowerCase().includes(part.toLowerCase()))
    )
    .join(' | ');

  const hasNutrition = [product.macros.protein, product.macros.sugar, product.macros.calories].some((v) => v !== '—');
  const servingSize = product.nutrition.servingSize;
  const highlights = [
    parseFloat(product.macros.protein) > 0 && `${product.macros.protein} protein`,
    servingSize && servingSize !== '1 Serving' && `Serving size: ${servingSize}`,
    selectedSize.servings > 1 && `${selectedSize.servings} servings`
  ].filter(Boolean);

  const handleSubscribe = () => {
    addToCart(product, selectedFlavor, selectedSize, quantity, true);
    openCart();
  };

  const handleAddToCart = () => {
    addToCart(product, selectedFlavor, selectedSize, quantity);
  };

  // 4 Featured products for "Can't Decide?" section
  const comboCandidateIds = [
    'triple-crunch-bars',
    'popped-protein-chips',
    'overnight-power-oats',
    'apex-pro-whey',
    'clear-whey-hydrolysate',
    'creapure-creatine',
    'night-micellar-casein'
  ];
  const shopComboProducts = comboCandidateIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p && p.id !== product.id))
    .slice(0, 4);

  // 8 recommended products for the 2 horizontal lines below
  const comboIds = new Set(shopComboProducts.map((p) => p.id));
  const otherProducts = allProducts.filter(
    (p) => p.id !== product.id && !comboIds.has(p.id) && p.inStock
  );
  const fromSameShop = (p: Product) => Boolean(product.shop && p.shop?.slug === product.shop.slug);
  const recommendedProducts = [
    ...otherProducts.filter(fromSameShop),
    ...otherProducts.filter((p) => !fromSameShop(p))
  ].slice(0, 8);

  return (
    <div className="flex flex-col w-full bg-white min-h-screen">
      <section className="w-full bg-white px-4 md:px-8 lg:px-16 py-6 md:py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
          {/* LEFT COLUMN: photos */}
          <div className="flex flex-col gap-6 min-w-0 lg:sticky lg:top-6">
            <div className="relative aspect-square max-h-[700px] w-full bg-white border border-neutral-200 overflow-hidden">
              <OptimizedImage
                key={images[activeImageIndex]}
                src={images[activeImageIndex]}
                alt={product.name}
                priority={true}
                targetWidth={1000}
                className="w-full h-full"
              />
              <button
                onClick={() => toggleSaveProduct(product.id)}
                aria-label={isSaved ? 'Remove from saved products' : 'Save this product'}
                className={`absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
                  isSaved ? 'bg-[#E63946] text-white' : 'bg-neutral-100 hover:bg-neutral-200 text-black'
                }`}
              >
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: `'FILL' ${isSaved ? 1 : 0}` }}>
                  favorite
                </span>
              </button>
            </div>

            {images.length > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => showImage(activeImageIndex - 1)}
                  aria-label="Previous photo"
                  className="shrink-0 w-11 h-11 rounded-full border border-neutral-300 hover:border-black flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">chevron_left</span>
                </button>
                <div ref={thumbsRef} className="flex gap-3 overflow-x-auto no-scrollbar min-w-0">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => showImage(idx)}
                      aria-label={`Show photo ${idx + 1}`}
                      aria-pressed={activeImageIndex === idx}
                      className={`shrink-0 w-20 h-20 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-white border-2 cursor-pointer transition-colors ${
                        activeImageIndex === idx ? 'border-black' : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <OptimizedImage src={img} alt="" targetWidth={240} className="w-full h-full" />
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => showImage(activeImageIndex + 1)}
                  aria-label="Next photo"
                  className="shrink-0 w-11 h-11 rounded-full border border-neutral-300 hover:border-black flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">chevron_right</span>
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: details */}
          <div className="flex flex-col gap-5 min-w-0 text-black">
            <div>
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm sm:text-base text-neutral-500 font-medium mb-2">
                <button onClick={() => setCurrentView('marketplace')} className="hover:text-black cursor-pointer">
                  Home
                </button>
                <span aria-hidden="true">›</span>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategoryFilter(product.category);
                    setCurrentView('catalog');
                  }}
                  className="hover:text-black cursor-pointer"
                >
                  {product.categoryLabel}
                </button>
              </nav>

              <div className="flex items-start justify-between gap-4">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight break-words min-w-0">
                  {title}
                </h1>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast('Link copied!', 'volt');
                  }}
                  aria-label="Share this product"
                  className="shrink-0 w-11 h-11 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">share</span>
                </button>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap mt-4 text-sm sm:text-base">
                {product.rating > 0 ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-800 font-semibold px-2.5 py-1 rounded-md">
                      {product.rating}
                      <span className="text-amber-500" aria-hidden="true">★</span>
                    </span>
                    <span className="text-neutral-600 font-medium">{product.reviewCount.toLocaleString('en-IN')} reviews</span>
                  </>
                ) : (
                  <span className="text-neutral-600 font-medium">No reviews yet</span>
                )}
                {product.shop && (
                  <span className="text-neutral-600 font-medium">
                    • Sold by{' '}
                    <button
                      onClick={() => navigateToPartnerStore(product.shop!.slug)}
                      className="font-semibold text-black underline underline-offset-4 cursor-pointer"
                    >
                      {product.shop.name}
                    </button>
                  </span>
                )}
              </div>
            </div>

            {highlights.length > 0 && (
              <div className="flex items-start gap-2.5 px-4 py-2.5 rounded-lg border border-lime-400 bg-lime-50 font-semibold text-sm sm:text-base">
                <span className="material-symbols-outlined text-xl shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>
                  bolt
                </span>
                <span>{highlights.join(' • ')}</span>
              </div>
            )}

            {/* Price */}
            <div>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="font-condensed text-5xl sm:text-6xl leading-none">{rupees(selectedSize.price)}</span>
                {discount > 0 && (
                  <>
                    <span className="text-xl sm:text-2xl text-neutral-500 line-through">{rupees(mrp!)}</span>
                    <span className="text-base sm:text-lg font-semibold text-green-700">{discount}% off</span>
                  </>
                )}
              </div>
              <p className="text-sm sm:text-base text-neutral-600 mt-3">
                Inclusive of all taxes
                {selectedSize.servings > 1 && ` • ${rupees(selectedSize.pricePerServing)} per serving`}
              </p>

              {canSubscribe(product) && <div className="mt-3 rounded-lg overflow-hidden">
                <p className="flex items-center gap-2 bg-lime-50 px-3 py-2 text-sm sm:text-base font-medium">
                  <span className="material-symbols-outlined text-xl text-amber-500">sell</span>
                  <span>
                    Use code <strong>FOREST25</strong> for 25% off your cart
                  </span>
                </p>
                <div className="flex items-center justify-between gap-3 bg-neutral-100 px-3 py-2.5 text-sm sm:text-base font-medium">
                  <span>
                    <strong className="text-green-700">{rupees(subscriptionPrice(selectedSize.price))}</strong> every 4 weeks when you
                    subscribe (save 15%)
                  </span>
                  <button
                    onClick={handleSubscribe}
                    disabled={!product.inStock}
                    className="shrink-0 bg-black hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-4 py-2 rounded-md cursor-pointer transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
              </div>}
            </div>

            {/* 1. Flavour */}
            {hasFlavors && (
              <div className="mt-3">
                <h2 className="font-condensed text-2xl sm:text-3xl uppercase mb-5">1. Choose flavour</h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-5 gap-2.5">
                  {product.flavors.map((flavor) => {
                    const photo = getFlavorImage(flavor.name);
                    const isSelected = selectedFlavor.id === flavor.id;
                    return (
                      <button
                        key={flavor.id}
                        onClick={() => setSelectedFlavor(flavor)}
                        disabled={!flavor.inStock}
                        aria-pressed={isSelected}
                        className={`flex flex-col items-center gap-2 px-2 py-3 min-h-[120px] rounded-lg border bg-white cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                          isSelected ? 'border-black ring-1 ring-black' : 'border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        {photo ? (
                          <img src={photo} alt="" loading="lazy" className="w-12 h-12 rounded-full object-cover" />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="w-12 h-12 rounded-full border border-neutral-200"
                            style={{ backgroundColor: flavor.color }}
                          />
                        )}
                        <span className="flex-1 flex items-center text-xs font-medium uppercase leading-snug text-center break-words">
                          {flavor.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. Weight or pack */}
            {hasSizes && (
              <div className="mt-3">
                <h2 className="font-condensed text-2xl sm:text-3xl uppercase mb-5">
                  {hasFlavors ? '2' : '1'}. Choose {isTub ? 'weight' : 'pack'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize.id === size.id;
                    const off = percentOff(size.price, mrpOf(size));
                    return (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={isSelected}
                        className={`relative flex flex-col text-left rounded-xl border overflow-hidden cursor-pointer transition-colors ${
                          isSelected ? 'border-black' : 'border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute top-0 right-0 flex items-center gap-1 bg-black text-white text-xs font-medium px-2.5 py-1 rounded-bl-lg">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            Selected
                          </span>
                        )}
                        <span className="block flex-1 w-full px-5 pt-7 pb-4">
                          <span className="block text-base text-neutral-600 font-medium">
                            {isTub && size.weight ? size.weight : size.label}
                          </span>
                          <span className="flex items-baseline gap-2 flex-wrap mt-1">
                            <span className="font-condensed text-2xl sm:text-3xl">{rupees(size.price)}</span>
                            {off > 0 && (
                              <>
                                <span className="text-neutral-500 line-through">{rupees(mrpOf(size)!)}</span>
                                <span className="text-xs font-semibold text-green-700">{off}% OFF</span>
                              </>
                            )}
                          </span>
                        </span>
                        {size.servings > 1 && (
                          <span
                            className={`block w-full px-5 py-2.5 text-sm font-semibold ${
                              isSelected ? 'bg-black text-white' : 'bg-neutral-100 text-black'
                            }`}
                          >
                            {rupees(size.pricePerServing)} x {size.servings} servings
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* About */}
            {(product.description || hasNutrition) && (
              <div className="mt-3">
                <h2 className="font-condensed text-2xl sm:text-3xl uppercase mb-3">About this product</h2>
                {product.description && (
                  <p className="text-base text-neutral-700 leading-relaxed whitespace-pre-line break-words">{product.description}</p>
                )}
                {hasNutrition && (
                  <dl className="grid grid-cols-3 gap-2.5 mt-4 text-center">
                    {[
                      ['Protein', product.macros.protein],
                      ['Sugar', product.macros.sugar],
                      ['Calories', product.macros.calories]
                    ].map(([label, value]) => (
                      <div key={label} className="flex flex-col-reverse rounded-lg bg-neutral-100 py-3">
                        <dt className="text-sm text-neutral-600">{label}</dt>
                        <dd className="text-xl font-semibold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}

            {/* Check Delivery */}
            <div className="flex flex-col gap-2">
              <span className="text-base font-semibold">Check delivery</span>
              <div className="flex items-center gap-0 border border-neutral-300 rounded-lg overflow-hidden bg-white max-w-md">
                <input
                  type="text"
                  placeholder="Enter your pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-sm text-black placeholder-neutral-500 bg-transparent outline-none font-medium"
                  maxLength={6}
                />
                <button
                  onClick={() => showToast(pincode ? `Delivery available at ${pincode}!` : 'Please enter a pincode', pincode ? 'volt' : 'info')}
                  className="px-5 py-2.5 bg-black text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Check
                </button>
              </div>
            </div>

            {/* Offers & Guarantee Box (handles objections before purchase) */}
            <div className="border border-neutral-200 rounded-xl p-4 sm:p-5 space-y-3 bg-white">
              <span className="text-base font-semibold block">Good to know</span>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-xl mt-0.5">local_shipping</span>
                <span className="text-sm text-neutral-700 font-medium">Free shipping on orders above ₹999.</span>
              </div>
              {canSubscribe(product) && <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-xl mt-0.5">sell</span>
                <span className="text-sm text-neutral-700 font-medium">Save 15% when you subscribe.</span>
              </div>}
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-xl mt-0.5">verified_user</span>
                <span className="text-sm text-neutral-700 font-medium">30-day taste guarantee or your money back.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {[
        { title: 'You might also like', products: shopComboProducts },
        { title: 'More products', products: recommendedProducts }
      ].map(({ title: heading, products }) => (
        <section key={heading} className="w-full bg-white border-t border-neutral-200 px-4 md:px-8 lg:px-16 py-10 md:py-14">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between gap-4 mb-6">
              <h2 className="font-condensed uppercase text-3xl sm:text-4xl">{heading}</h2>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategoryFilter('all');
                  setCurrentView('catalog');
                }}
                className="shrink-0 text-sm sm:text-base font-medium underline underline-offset-4 cursor-pointer"
              >
                See all products
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  isSaved={isProductSaved(item.id)}
                  onNavigate={navigateToProduct}
                  onToggleSave={toggleSaveProduct}
                  onOpenDrawer={openFlavorDrawer}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* STICKY BOTTOM BAR */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-4 md:px-8 lg:px-16 py-2.5 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Product Thumbnail & Name */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex w-11 h-11 border border-neutral-200 rounded-lg shrink-0 items-center justify-center overflow-hidden">
              <OptimizedImage
                src={images[0]}
                alt={product.name}
                targetWidth={60}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="hidden sm:block text-sm font-semibold text-black truncate">
                {product.name}
              </span>
              <span className="text-xs text-neutral-600 font-medium sm:truncate">
                <span className="hidden sm:inline">
                  {hasFlavors && `${selectedFlavor.name} • `}
                  {hasSizes && `${selectedSize.label} • `}
                </span>
                <strong className="text-lg sm:text-xs text-black">₹{Math.round(selectedSize.price).toLocaleString('en-IN')}</strong>
              </span>
            </div>
          </div>

          {/* Quantity Selector + Add to Cart Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quantity Selector */}
            <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 sm:w-9 h-9 sm:h-10 flex items-center justify-center text-black text-lg hover:bg-neutral-100 cursor-pointer transition-colors"
              >
                −
              </button>
              <span className="w-7 sm:w-8 text-center text-sm font-semibold text-black">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 sm:w-9 h-9 sm:h-10 flex items-center justify-center text-black text-lg hover:bg-neutral-100 cursor-pointer transition-colors"
              >
                +
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="disabled:opacity-40 disabled:cursor-not-allowed px-5 sm:px-8 py-2.5 sm:py-3 bg-black hover:bg-neutral-800 text-white rounded-lg font-semibold text-sm sm:text-base transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="hidden sm:inline material-symbols-outlined text-base">shopping_cart</span>
              <span>{product.inStock ? 'Add to cart' : 'Sold out'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
