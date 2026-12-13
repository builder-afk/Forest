import { Product } from '../types';
import { PartnerBrand } from '../data/partnerBrands';

export type ShopCategory = Product['category'];

export const SHOP_CATEGORIES: { id: ShopCategory; label: string }[] = [
  { id: 'powders', label: 'Protein Powders' },
  { id: 'bars', label: 'Protein Bars' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'oats', label: 'Oats' },
  { id: 'pre-workout', label: 'Pre-Workout & Creatine' },
  { id: 'drinks', label: 'Drinks' }
];

export const MAX_PRODUCT_IMAGES = 6;

/** What a seller fills in for a product. */
export interface ShopProductInput {
  name: string;
  description: string;
  category: ShopCategory;
  price: number;
  originalPrice: number | null;
  stock: number;
  size: string;
  flavors: string[];
  protein: number | null;
  sugar: number | null;
  calories: number | null;
  images: string[];
  status: 'live' | 'hidden';
}

export interface ShopProduct extends ShopProductInput {
  id: string;
  slug: string;
  createdAt: string;
  /** Only sent to the shop itself: where the store owner's review stands. */
  review?: 'pending' | 'approved' | 'rejected';
  /** What the owner asked to change, when the review is 'rejected'. */
  reviewNote?: string;
  /** Whether an approved version is on the store. */
  isOnStore?: boolean;
}

export interface ShopDetails {
  name: string;
  tagline: string;
  bio: string;
  location: string;
  logo: string;
  /** Subscriptions and store-wide codes also apply to this shop's products. */
  joinsOffers: boolean;
  /** Where customers pay. Only sent to the shop itself. */
  whatsapp?: string;
  /** Where order alerts go. Only sent to the shop itself. */
  email?: string;
}

export interface Shop extends ShopDetails {
  id: string;
  slug: string;
  createdAt: string;
  products: ShopProduct[];
}

// --- Requests ----------------------------------------------------------------

async function request<T>(path: string, init: RequestInit = {}, key?: string): Promise<T> {
  const headers = new Headers(init.headers);
  if (key) headers.set('Authorization', `Bearer ${key}`);
  let res: Response;
  try {
    res = await fetch(`/api${path}`, { ...init, headers });
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error(data?.error || "The shop server isn't responding. Please try again.");
  }
  return data as T;
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});

// An access key is "<shop id>.<secret>", so the key alone identifies the shop.
const shopPath = (key: string) => `/shops/${encodeURIComponent(key.split('.')[0])}`;

export const fetchShops = () => request<{ shops: Shop[] }>('/shops').then((r) => r.shops);

export const createShop = (name: string, whatsapp: string) =>
  request<{ shop: Shop; key: string }>('/shops', json('POST', { name, whatsapp }));

export const fetchOwnShop = (key: string) =>
  request<{ shop: Shop }>(shopPath(key), {}, key).then((r) => r.shop);

export const updateShop = (key: string, changes: Partial<ShopDetails>) =>
  request<{ shop: Shop }>(shopPath(key), json('PATCH', changes), key).then((r) => r.shop);

export const createProduct = (key: string, product: ShopProductInput) =>
  request<{ shop: Shop }>(`${shopPath(key)}/products`, json('POST', product), key).then((r) => r.shop);

export const updateProduct = (key: string, id: string, changes: Partial<ShopProductInput>) =>
  request<{ shop: Shop }>(`${shopPath(key)}/products/${id}`, json('PATCH', changes), key).then((r) => r.shop);

export const deleteProduct = (key: string, id: string) =>
  request<{ shop: Shop }>(`${shopPath(key)}/products/${id}`, { method: 'DELETE' }, key).then((r) => r.shop);

/** Shrinks a photo to a sensible web size, then uploads it. Returns its URL. */
export async function uploadImage(key: string, file: File): Promise<string> {
  const body = await shrinkImage(file);
  const { url } = await request<{ url: string }>(
    `${shopPath(key)}/images`,
    { method: 'POST', headers: { 'Content-Type': body.type }, body },
    key
  );
  return url;
}

async function shrinkImage(file: File, maxSide = 1280): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`"${file.name}" can't be read as an image. Use a JPG, PNG or WebP file.`);
  }
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext('2d')!;
  // JPEG has no transparency, so cut-out product shots go on white.
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error(`"${file.name}" could not be processed. Try a smaller image.`);
  return blob;
}

// --- Conversion to the shapes the storefront already renders -------------------

const FLAVOR_COLORS = ['#FFE600', '#0038FF', '#E63946', '#3d2314', '#e8dcba', '#4a9d5b'];
const grams = (value: number | null) => (value === null ? '—' : `${value}g`);

export function toProduct(shop: Pick<Shop, 'slug' | 'name' | 'joinsOffers'>, item: ShopProduct): Product {
  const categoryLabel = SHOP_CATEGORIES.find((c) => c.id === item.category)?.label || item.category;
  const flavors = item.flavors.length > 0 ? item.flavors : ['Standard'];
  const originalPrice =
    item.originalPrice && item.originalPrice > item.price ? item.originalPrice : undefined;

  return {
    id: `shop-${item.id}`,
    slug: item.slug,
    name: item.name,
    subtitle: [shop.name, item.size].filter(Boolean).join(' • '),
    badge: item.stock > 0 ? undefined : 'Sold out',
    category: item.category,
    categoryLabel,
    rating: 0,
    reviewCount: 0,
    price: item.price,
    originalPrice,
    image: item.images[0],
    galleryImages: item.images,
    macros: {
      protein: grams(item.protein),
      sugar: grams(item.sugar),
      calories: item.calories === null ? '—' : String(item.calories)
    },
    flavors: flavors.map((name, i) => ({
      id: `flavor-${i}`,
      name,
      color: FLAVOR_COLORS[i % FLAVOR_COLORS.length],
      inStock: item.stock > 0
    })),
    sizes: [
      {
        id: 'standard',
        label: item.size || 'Standard',
        weight: item.size,
        servings: 0,
        price: item.price,
        originalPrice,
        pricePerServing: 0
      }
    ],
    nutrition: {
      servingSize: '',
      servingsPerContainer: 0,
      calories: item.calories ?? 0,
      protein: item.protein ?? 0,
      sugar: item.sugar ?? 0,
      totalFat: 0,
      carbohydrates: 0
    },
    inStock: item.stock > 0,
    dietaryTags: [],
    description: item.description,
    shop: { slug: shop.slug, name: shop.name, joinsOffers: shop.joinsOffers }
  };
}

/** A seller's shop in the shape the storefront switcher uses for partner brands. */
export function toPartnerBrand(shop: Shop): PartnerBrand {
  return {
    id: shop.slug,
    name: shop.name,
    tag: shop.tagline,
    code: '',
    discountPercentage: 0,
    rating: '',
    reviewCount: 0,
    icon: shop.name.slice(0, 2).toUpperCase(),
    image: shop.logo || shop.products[0]?.images[0] || '',
    bio: shop.bio
  };
}
