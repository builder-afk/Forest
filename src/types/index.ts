export interface Flavor {
  id: string;
  name: string;
  color: string;
  accentColor?: string;
  inStock: boolean;
  notes?: string;
}

export interface SizeOption {
  id: string;
  label: string;
  weight: string;
  servings: number;
  price: number;
  originalPrice?: number;
  pricePerServing: number;
}

export interface NutritionFacts {
  servingSize: string;
  servingsPerContainer: number;
  calories: number;
  protein: number;
  bcaas?: number;
  sugar: number;
  totalFat: number;
  saturatedFat?: number;
  transFat?: number;
  cholesterol?: number;
  sodium?: number;
  carbohydrates: number;
  dietaryFiber?: number;
  potassium?: number;
  calcium?: number;
  iron?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  badge?: string;
  badgeType?: 'primary' | 'secondary' | 'tertiary' | 'carbon';
  subtitle: string;
  category: 'powders' | 'bars' | 'snacks' | 'oats' | 'pre-workout' | 'drinks';
  categoryLabel: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  subscriptionPrice?: number;
  image: string;
  galleryImages: string[];
  macros: {
    protein: string;
    bcaa?: string;
    sugar: string;
    calories: string;
    carbs?: string;
    fat?: string;
  };
  flavors: Flavor[];
  sizes: SizeOption[];
  nutrition: NutritionFacts;
  isBestSeller?: boolean;
  isNew?: boolean;
  isHighStim?: boolean;
  inStock: boolean;
  dietaryTags: string[];
  description: string;
  /** Set on products uploaded by a seller through the admin panel. */
  shop?: { slug: string; name: string; joinsOffers: boolean };
}

export interface CartItem {
  id: string;
  product: Product;
  flavor: Flavor;
  size: SizeOption;
  quantity: number;
  isSubscription: boolean;
  frequency?: string;
}

