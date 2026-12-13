import React, { useEffect, useRef, useState } from 'react';
import {
  MAX_PRODUCT_IMAGES,
  SHOP_CATEGORIES,
  Shop,
  ShopCategory,
  ShopProduct,
  ShopProductInput,
  createProduct,
  updateProduct,
  uploadImage
} from '../utils/shopApi';

export const inputClass =
  'w-full px-3 py-2.5 bg-surface-container-low rounded-lg text-on-surface text-sm border border-neutral-200 placeholder:text-on-surface-variant focus:outline-none focus:border-on-surface';

export const Field: React.FC<{ label: string; hint?: string; className?: string; children: React.ReactNode }> = ({
  label,
  hint,
  className = '',
  children
}) => (
  <label className={`block ${className}`}>
    <span className="block text-xs font-semibold text-on-surface mb-1">
      {label}
      {hint && <span className="font-medium text-on-surface-variant"> {hint}</span>}
    </span>
    {children}
  </label>
);

/** A picture already on the server (url) or picked from the device and not uploaded yet (file). */
interface EditorImage {
  id: string;
  src: string;
  file?: File;
}

let nextImageId = 0;
const numberText = (n: number | null | undefined) => (n === null || n === undefined ? '' : String(n));
const optionalNumber = (value: string) => (value.trim() === '' ? null : Number(value));

interface ProductEditorProps {
  shopKey: string;
  product: ShopProduct | null;
  onClose: () => void;
  onSaved: (shop: Shop, message: string) => void;
}

export const ProductEditor: React.FC<ProductEditorProps> = ({ shopKey, product, onClose, onSaved }) => {
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    category: product?.category ?? ('powders' as ShopCategory),
    price: numberText(product?.price),
    originalPrice: numberText(product?.originalPrice),
    stock: numberText(product?.stock),
    size: product?.size ?? '',
    flavors: product?.flavors.join(', ') ?? '',
    protein: numberText(product?.protein),
    sugar: numberText(product?.sugar),
    calories: numberText(product?.calories),
    live: product ? product.status === 'live' : true
  });
  const [images, setImages] = useState<EditorImage[]>(
    () => product?.images.map((url) => ({ id: url, src: url })) ?? []
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);

  // Release the device previews when the editor closes.
  const imagesRef = useRef(images);
  imagesRef.current = images;
  useEffect(
    () => () => imagesRef.current.forEach((img) => img.file && URL.revokeObjectURL(img.src)),
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSaving, onClose]);

  const set =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const addFiles = (files: FileList | null) => {
    const pictures = Array.from(files ?? []).filter((f) => f.type.startsWith('image/'));
    const room = MAX_PRODUCT_IMAGES - images.length;
    setError(
      files && pictures.length < files.length
        ? 'Only image files can be added.'
        : pictures.length > room
          ? `A product can have up to ${MAX_PRODUCT_IMAGES} images.`
          : ''
    );
    setImages((prev) => [
      ...prev,
      ...pictures
        .slice(0, room)
        .map((file) => ({ id: `new-${nextImageId++}`, src: URL.createObjectURL(file), file }))
    ]);
  };

  const removeImage = (image: EditorImage) => {
    if (image.file) URL.revokeObjectURL(image.src);
    setImages((prev) => prev.filter((i) => i.id !== image.id));
  };

  const makeCover = (image: EditorImage) =>
    setImages((prev) => [image, ...prev.filter((i) => i.id !== image.id)]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setError('Add at least one product image.');
      return;
    }
    const price = Number(form.price);
    const originalPrice = optionalNumber(form.originalPrice);
    if (originalPrice !== null && originalPrice < price) {
      setError('MRP cannot be lower than the selling price.');
      return;
    }

    setError('');
    setIsSaving(true);
    try {
      // Remember finished uploads, so retrying after a failure doesn't send them twice.
      const urls: string[] = [];
      for (const image of images) {
        if (!image.file) {
          urls.push(image.src);
          continue;
        }
        const url = await uploadImage(shopKey, image.file);
        URL.revokeObjectURL(image.src);
        setImages((prev) => prev.map((i) => (i.id === image.id ? { id: i.id, src: url } : i)));
        urls.push(url);
      }

      const input: ShopProductInput = {
        name: form.name,
        description: form.description,
        category: form.category,
        price,
        originalPrice,
        stock: Number(form.stock),
        size: form.size,
        flavors: form.flavors.split(',').map((f) => f.trim()).filter(Boolean),
        protein: optionalNumber(form.protein),
        sugar: optionalNumber(form.sugar),
        calories: optionalNumber(form.calories),
        images: urls,
        status: form.live ? 'live' : 'hidden'
      };
      const shop = product
        ? await updateProduct(shopKey, product.id, input)
        : await createProduct(shopKey, input);
      const saved = shop.products.find((p) => p.id === product?.id) ?? shop.products.find((p) => !p.isOnStore);
      onSaved(
        shop,
        saved?.review === 'pending'
          ? `${form.name.trim()} saved. It goes on the store once it's approved.`
          : product
            ? `${form.name.trim()} updated`
            : `${form.name.trim()} saved`
      );
    } catch (err) {
      setError((err as Error).message);
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-editor-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-inverse-surface/60 p-2 sm:p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest rounded-2xl shadow-2xl w-full max-w-2xl max-h-full flex flex-col border border-neutral-200"
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-neutral-200">
          <h2 id="product-editor-title" className="font-condensed uppercase text-xl text-on-surface">
            {product ? 'Edit product' : 'Add a product'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close"
            className="p-1.5 text-on-surface-variant hover:text-on-surface rounded-lg hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* A fieldset can't scroll reliably inside a flex column, so this wrapper does. */}
        <div className="flex-1 min-h-0 overflow-y-auto">
        <fieldset disabled={isSaving} className="px-5 sm:px-7 py-5 space-y-5 min-w-0">
          {/* Images */}
          <div>
            <span className="block text-xs font-semibold text-on-surface mb-1">
              Product images{' '}
              <span className="font-medium text-on-surface-variant">
                up to {MAX_PRODUCT_IMAGES}. The first one is the cover.
              </span>
            </span>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                addFiles(e.dataTransfer.files);
              }}
              className={`grid grid-cols-3 sm:grid-cols-4 gap-3 p-3 rounded-xl border border-dashed ${
                isDragging ? 'border-on-surface bg-surface-container' : 'border-neutral-200'
              }`}
            >
              {images.map((image, index) => (
                <div
                  key={image.id}
                  className="relative aspect-square rounded-lg overflow-hidden border border-neutral-200 bg-white"
                >
                  <img src={image.src} alt={`Product image ${index + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(image)}
                    aria-label={`Remove image ${index + 1}`}
                    className="absolute top-1 right-1 w-7 h-7 rounded-md bg-black text-white flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">close</span>
                  </button>
                  {index === 0 ? (
                    <span className="absolute bottom-0 inset-x-0 bg-black text-white text-xs font-medium text-center py-1">
                      Cover
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => makeCover(image)}
                      className="absolute bottom-0 inset-x-0 bg-white text-black text-sm font-medium py-1 border-t border-neutral-200 cursor-pointer"
                    >
                      Make cover
                    </button>
                  )}
                </div>
              ))}
              {images.length < MAX_PRODUCT_IMAGES && (
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className={`rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface flex flex-col items-center justify-center gap-1 text-sm font-medium cursor-pointer ${
                    images.length === 0 ? 'col-span-full py-10' : 'aspect-square'
                  }`}
                >
                  <span className="material-symbols-outlined text-[26px]">add_photo_alternate</span>
                  {images.length === 0 ? 'Drop images here or choose files' : 'Add image'}
                </button>
              )}
            </div>
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              aria-label="Choose product images"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = '';
              }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-4">
            <Field label="Product name" className="col-span-2 sm:col-span-6">
              <input required maxLength={120} value={form.name} onChange={set('name')} placeholder="Chocolate whey protein" className={inputClass} />
            </Field>
            <Field label="Description" hint="optional" className="col-span-2 sm:col-span-6">
              <textarea rows={3} maxLength={3000} value={form.description} onChange={set('description')} className={inputClass} />
            </Field>
            <Field label="Category" className="col-span-2 sm:col-span-3">
              <select value={form.category} onChange={set('category')} className={inputClass}>
                {SHOP_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Pack size" hint="optional" className="col-span-2 sm:col-span-3">
              <input maxLength={60} value={form.size} onChange={set('size')} placeholder="1 kg" className={inputClass} />
            </Field>
            <Field label="Price (₹)" className="sm:col-span-2">
              <input required type="number" min="1" max="10000000" step="any" value={form.price} onChange={set('price')} className={inputClass} />
            </Field>
            <Field label="MRP (₹)" hint="optional" className="sm:col-span-2">
              <input type="number" min="1" max="10000000" step="any" value={form.originalPrice} onChange={set('originalPrice')} className={inputClass} />
            </Field>
            <Field label="Units in stock" className="col-span-2">
              <input required type="number" min="0" max="1000000" step="1" value={form.stock} onChange={set('stock')} className={inputClass} />
            </Field>
            <Field label="Flavours" hint="optional, separate with commas" className="col-span-2 sm:col-span-6">
              <input value={form.flavors} onChange={set('flavors')} placeholder="Chocolate, Vanilla" className={inputClass} />
            </Field>
            <Field label="Protein (g)" hint="optional" className="sm:col-span-2">
              <input type="number" min="0" max="1000" step="any" value={form.protein} onChange={set('protein')} className={inputClass} />
            </Field>
            <Field label="Sugar (g)" hint="optional" className="sm:col-span-2">
              <input type="number" min="0" max="1000" step="any" value={form.sugar} onChange={set('sugar')} className={inputClass} />
            </Field>
            <Field label="Calories" hint="optional" className="col-span-2">
              <input type="number" min="0" max="10000" step="any" value={form.calories} onChange={set('calories')} className={inputClass} />
            </Field>
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-on-surface cursor-pointer">
            <input
              type="checkbox"
              checked={form.live}
              onChange={(e) => setForm((prev) => ({ ...prev, live: e.target.checked }))}
              className="w-4 h-4 accent-black"
            />
            Show this product in my storefront
          </label>
          <p className="text-sm text-on-surface-variant">
            New products, and changes to what customers see, go on the store once the store owner approves them.
            Stock changes go live straight away.
          </p>
        </fieldset>
        </div>

        <div className="px-5 sm:px-7 py-4 border-t border-neutral-200 flex flex-wrap items-center justify-end gap-3">
          {error && (
            <p role="alert" className="mr-auto text-sm font-medium text-error">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="px-4 py-2.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-medium rounded-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-white text-sm font-semibold rounded-lg cursor-pointer disabled:opacity-60"
          >
            {isSaving ? 'Saving…' : product ? 'Save changes' : 'Add product'}
          </button>
        </div>
      </form>
    </div>
  );
};
