import {
  Product,
} from '../types';
import extractedImages from './extracted_images.json';
import { NEW_PRODUCTS } from './newProducts';
import { ASSET_PRODUCTS } from './assetsProducts';
import { SPOTLIGHT_PRODUCTS } from './brandSpotlightData';
import { BUNDLE_PRODUCTS } from './bundleData';

// Helper to safely get image
export const IMAGES = extractedImages as Record<string, string>;

export const PRODUCTS: Product[] = [
  {
    id: 'apex-pro-whey',
    slug: 'apex-pro-whey-isolate',
    name: 'Apex Pro Whey Protein',
    subtitle: 'Our everyday whey protein',
    badge: 'Bestseller',
    badgeType: 'primary',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.9,
    reviewCount: 1842,
    price: 4799,
    originalPrice: 5599,
    subscriptionPrice: 4079,
    image: IMAGES['Apex Pro Whey Isolate Tub 5lb'] || IMAGES['Massive 5lb tub of high-performance Apex Pro Whey Isolate in athletic obsidian packaging with vibrant volt green accents, set on an engineered concrete testing platform.'],
    galleryImages: [
      IMAGES['Apex Pro Whey Isolate Tub 5lb'],
      IMAGES['Front Tub'],
      IMAGES['Macro Label'],
      IMAGES['Instant Dissolution'],
      IMAGES['Athlete In Gym']
    ],
    macros: {
      protein: '30g',
      bcaa: '5.5g',
      sugar: '0g',
      calories: '120',
      carbs: '< 1g',
      fat: '0.5g'
    },
    flavors: [
      { id: 'chocolate-fudge', name: 'Double Rich Dutch Cocoa', color: '#3d2314', accentColor: '#d4ff00', inStock: true, notes: 'Rich, velvety European cocoa without chalky sweetness',  },
      { id: 'vanilla-bean', name: 'Tahitian Vanilla Bean', color: '#e8dcba', accentColor: '#536600', inStock: true, notes: 'Pure aromatic Bourbon vanilla pods with floral warmth',  },
      { id: 'strawberry-cream', name: 'Wild Strawberry Cream', color: '#c94d65', accentColor: '#ff5722', inStock: true, notes: 'Freeze-dried Alpine strawberries with rich churned cream notes',  },
      { id: 'unflavored-cfm', name: 'Unflavored', color: '#deded7', accentColor: '#006875', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '2lb', label: '2 LB TUB', weight: '2 lbs (908g)', servings: 30, price: 4799, originalPrice: 5599, pricePerServing: 160 },
      { id: '5lb', label: '5 LB TUB (BEST VALUE)', weight: '5 lbs (2.27kg)', servings: 75, price: 9599, originalPrice: 11199, pricePerServing: 128 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (34g)',
      servingsPerContainer: 75,
      calories: 120,
      protein: 30,
      bcaas: 5.5,
      sugar: 0,
      totalFat: 0.5,
      saturatedFat: 0,
      transFat: 0,
      cholesterol: 5,
      sodium: 110,
      carbohydrates: 0.8,
      dietaryFiber: 0,
      potassium: 160,
      calcium: 140,
      iron: 0.4,
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['Non-GMO', 'Gluten-Free', 'Lactose-Free', 'No Added Sugar'],
    description: 'A smooth, easy-mixing whey protein for everyday shakes. Blend it with water or milk, or stir it into your oats.',
  },
  {
    id: 'apex-hydrolyzed-whey',
    slug: 'apex-hydrolyzed-whey-isolate',
    name: 'Apex Fast Whey Protein',
    subtitle: 'Light whey protein for after a workout',
    badge: 'Bestseller',
    badgeType: 'secondary',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.95,
    reviewCount: 940,
    price: 5199,
    originalPrice: 5999,
    subscriptionPrice: 4419,
    image: IMAGES['Premium sleek matte black supplement tub of Apex Hydrolyzed Whey Isolate with high-contrast electric volt green accents, set against a pristine minimalist studio pedestal with soft dramatic studio light.'] || IMAGES['Matte black tub of Apex Hydrolyzed Whey Isolate sports nutrition protein supplement with neon volt typography and batch lab tag, clean lighting against soft gray surface'],
    galleryImages: [
      IMAGES['Premium sleek matte black supplement tub of Apex Hydrolyzed Whey Isolate with high-contrast electric volt green accents, set against a pristine minimalist studio pedestal with soft dramatic studio light.'],
      IMAGES['Matte black tub of Apex Hydrolyzed Whey Isolate sports nutrition protein supplement with neon volt typography and batch lab tag, clean lighting against soft gray surface']
    ],
    macros: {
      protein: '31g',
      bcaa: '6.2g',
      sugar: '0g',
      calories: '125',
      carbs: '0.5g',
      fat: '0.2g'
    },
    flavors: [
      { id: 'dark-cocoa', name: 'Belgian Dark Chocolate', color: '#2a1a12', inStock: true, notes: 'Deep 85% cocoa with subtle sea salt bite' },
      { id: 'glazed-donut', name: 'Glazed Cinnamon Donut', color: '#d1985c', inStock: true, notes: 'Warm bakery glaze and Ceylon cinnamon' }
    ],
    sizes: [
      { id: '2lb', label: '2 LB TUB', weight: '2 lbs (908g)', servings: 30, price: 5199, originalPrice: 5999, pricePerServing: 173 },
      { id: '4lb', label: '4 LB TUB', weight: '4 lbs (1.81kg)', servings: 60, price: 9599, originalPrice: 11199, pricePerServing: 160 }
    ],
    nutrition: {
      servingSize: '1 Scoop (33g)',
      servingsPerContainer: 60,
      calories: 125,
      protein: 31,
      bcaas: 6.2,
      sugar: 0,
      totalFat: 0.2,
      carbohydrates: 0.5
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['Zero Sugar'],
    description: 'A light whey protein that mixes quickly and goes down easily after training.'
  },
  {
    id: 'clear-whey-hydrolysate',
    slug: 'clear-whey-hydrolysate',
    name: 'Clear Whey Protein',
    subtitle: 'Light and fruity, like a juice',
    badge: 'New',
    badgeType: 'tertiary',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.88,
    reviewCount: 612,
    price: 3599,
    originalPrice: 3999,
    subscriptionPrice: 3059,
    image: IMAGES['Apex Clear Whey Hydrolysate slim canister with translucent light cyan and neon volt branding, surrounded by condensation drops representing refreshing fruit-infused protein.'] || IMAGES['Clear Whey Hydrolysate Citrus translucent sports drink jar with glowing electric yellow-lime liquid inside, droplets of condensation, pristine white reflective backdrop.'],
    galleryImages: [
      IMAGES['Apex Clear Whey Hydrolysate slim canister with translucent light cyan and neon volt branding, surrounded by condensation drops representing refreshing fruit-infused protein.'],
      IMAGES['Athlete pouring clear watermelon protein hydrolysate into icy glass tumbler post endurance bike ride']
    ],
    macros: {
      protein: '22g',
      bcaa: '4.8g',
      sugar: '0g',
      calories: '90',
      carbs: '0g',
      fat: '0g'
    },
    flavors: [
      { id: 'citrus-lime', name: 'Electric Citrus Tangerine', color: '#ffb300', inStock: true, notes: 'A crisp citrus burst' },
      { id: 'watermelon-splash', name: 'Sour Watermelon Splash', color: '#ff4d6d', inStock: true, notes: 'Refreshing summer watermelon with tangy bite' },
      { id: 'green-apple', name: 'Crisp Fuji Apple', color: '#7cb518', inStock: true, notes: 'Tart green apple' }
    ],
    sizes: [
      { id: '1.8lb', label: '25 SERVINGS', weight: '1.4 lbs (650g)', servings: 25, price: 3599, pricePerServing: 144 }
    ],
    nutrition: {
      servingSize: '1 Level Scoop (26g)',
      servingsPerContainer: 25,
      calories: 90,
      protein: 22,
      bcaas: 4.8,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 0
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Lactose-Free'],
    description: 'A refreshing protein drink that tastes like fruit juice instead of a milkshake. 22g protein and no sugar.'
  },
  {
    id: 'raw-plant-fuel',
    slug: 'raw-plant-fuel',
    name: 'Apex Plant Protein 2.5lb',
    subtitle: 'Pea, pumpkin seed and fava bean protein',
    badge: 'Vegan',
    badgeType: 'carbon',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.82,
    reviewCount: 479,
    price: 3999,
    originalPrice: 4559,
    subscriptionPrice: 3399,
    image: IMAGES['Matte dark olive and carbon black tub of Apex Raw Plant Fuel vegan protein powder, set on a modern architectural concrete surface with subtle plant shadows.'] || IMAGES['Raw Plant Fuel botanical protein canister in earthy sage green and matte white packaging, clean studio setting with organic botanical accents and studio illumination.'],
    galleryImages: [
      IMAGES['Matte dark olive and carbon black tub of Apex Raw Plant Fuel vegan protein powder, set on a modern architectural concrete surface with subtle plant shadows.']
    ],
    macros: {
      protein: '26g',
      bcaa: '4.6g',
      sugar: '< 1g',
      calories: '130',
      carbs: '2g',
      fat: '1.5g'
    },
    flavors: [
      { id: 'vanilla-chai', name: 'Madagascar Vanilla Pod', color: '#f3e9d2', inStock: true, notes: 'Smooth, velvety vanilla' },
      { id: 'dark-cacao', name: 'Salted Dark Cacao', color: '#382216', inStock: true, notes: 'Pure organic fair-trade Peruvian cacao' }
    ],
    sizes: [
      { id: '2.5lb', label: '2.5 LB TUB', weight: '2.5 lbs (1.13kg)', servings: 30, price: 3999, pricePerServing: 133 }
    ],
    nutrition: {
      servingSize: '1 Scoop (37g)',
      servingsPerContainer: 30,
      calories: 130,
      protein: 26,
      bcaas: 4.6,
      sugar: 0.5,
      totalFat: 1.5,
      carbohydrates: 2
    },
    inStock: true,
    dietaryTags: ['Vegan', 'Soy-Free'],
    description: 'A smooth plant protein made from peas, pumpkin seeds and fava beans.'
  },
  {
    id: 'night-micellar-casein',
    slug: 'night-micellar-casein',
    name: 'Apex Night Protein',
    subtitle: 'A thick, creamy bedtime shake',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.87,
    reviewCount: 520,
    price: 4399,
    originalPrice: 5039,
    subscriptionPrice: 3739,
    image: IMAGES['Matte midnight navy and graphite tub of Apex Night Micellar Casein, presented in deep calm lighting with sharp silver and volt typography.'] || IMAGES['Deep obsidian tub of Apex Night Micellar Casein with rich dark chocolate visual cues and laboratory grade seal'],
    galleryImages: [
      IMAGES['Matte midnight navy and graphite tub of Apex Night Micellar Casein, presented in deep calm lighting with sharp silver and volt typography.']
    ],
    macros: {
      protein: '25g',
      bcaa: '5.0g',
      sugar: '0g',
      calories: '120',
      carbs: '1g',
      fat: '0.5g'
    },
    flavors: [
      { id: 'chocolate-silk', name: 'Chocolate Silk Pudding', color: '#2f1e14', inStock: true, notes: 'Thick, dessert-like mousse consistency' },
      { id: 'vanilla-creme', name: 'Vanilla Crème Brûlée', color: '#eedbb0', inStock: true, notes: 'Golden vanilla with caramelized warmth' }
    ],
    sizes: [
      { id: '4lb', label: '4 LB TUB', weight: '4 lbs (1.81kg)', servings: 52, price: 4399, pricePerServing: 84 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (35g)',
      servingsPerContainer: 52,
      calories: 120,
      protein: 25,
      bcaas: 5.0,
      sugar: 0,
      totalFat: 0.5,
      carbohydrates: 1
    },
    inStock: true,
    dietaryTags: [],
    description: 'A slow-digesting milk protein that makes a thick, creamy shake to have before bed.'
  },
  {
    id: 'triple-crunch-bars',
    slug: 'triple-crunch-protein-bars',
    name: 'Apex Triple Crunch Bars (12 Pack)',
    subtitle: 'Crispy layered protein bars',
    badge: 'Bestseller',
    badgeType: 'secondary',
    category: 'bars',
    categoryLabel: 'Protein Bars & Snacks',
    rating: 4.92,
    reviewCount: 2310,
    price: 2799,
    originalPrice: 3199,
    subscriptionPrice: 2379,
    image: IMAGES['Modern display box of 12 Apex Triple Crunch Bars with high protein chocolate crisps visible in a cross-section bar render, high contrast studio lighting.'] || IMAGES['Box of 12 Apex Triple Crunch Protein Bars Dark Chocolate Peanut Butter displayed with one open bar revealing multi-layer crisp filling, modern studio photo'],
    galleryImages: [
      IMAGES['Modern display box of 12 Apex Triple Crunch Bars with high protein chocolate crisps visible in a cross-section bar render, high contrast studio lighting.'],
      IMAGES['Apex triple crunch protein bar cut in half showing crisp protein puff layers and caramel center on minimalist white tabletop, commercial sports nutrition product photo'],
      IMAGES['Array of unwrapped chocolate and peanut butter crispy athletic protein bars arranged cleanly on white studio surface']
    ],
    macros: {
      protein: '20g',
      sugar: '1g',
      calories: '210',
      carbs: '22g',
      fat: '7g'
    },
    flavors: [
      { id: 'peanut-butter', name: 'Dark Chocolate Peanut Butter', color: '#b97a38', inStock: true, notes: 'Roasted Spanish peanut butter layer with sea salt' },
      { id: 'salted-caramel', name: 'Salted Caramel Crunch', color: '#c68642', inStock: true, notes: 'Golden gooey caramel with crispy protein pearls' },
      { id: 'cookies-cream', name: 'Cookies & Cream Crisp', color: '#383838', inStock: true, notes: 'Dark cocoa wafer crisps smothered in white ganache' }
    ],
    sizes: [
      { id: '12pk', label: '12 BARS PER BOX', weight: '720g total', servings: 12, price: 2799, pricePerServing: 233 }
    ],
    nutrition: {
      servingSize: '1 Bar (60g)',
      servingsPerContainer: 12,
      calories: 210,
      protein: 20,
      sugar: 1,
      totalFat: 7,
      carbohydrates: 22
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['20g Protein', 'Low Sugar', 'High Fiber'],
    description: 'Crispy wafer layers with a rich chocolatey coating. 20g protein in every bar.'
  },
  {
    id: 'popped-protein-chips',
    slug: 'popped-protein-chips',
    name: 'Apex Popped Protein Chips (8 Pack)',
    subtitle: 'Savory chips, baked and never fried',
    category: 'snacks',
    categoryLabel: 'Protein Bars & Snacks',
    rating: 4.79,
    reviewCount: 388,
    price: 2159,
    originalPrice: 2399,
    subscriptionPrice: 1835,
    image: IMAGES['Multi-pack bags of Apex Popped Protein Chips in aerodynamic matte foil packaging with sea salt and jalapeno illustrations, shot in sharp editorial focus.'] || IMAGES['Apex Pro-Popped Protein Chips 8 pack bags Zesty BBQ flavor styled with scattered crispy protein chips on clean white modern surface'],
    galleryImages: [
      IMAGES['Multi-pack bags of Apex Popped Protein Chips in aerodynamic matte foil packaging with sea salt and jalapeno illustrations, shot in sharp editorial focus.']
    ],
    macros: {
      protein: '16g',
      sugar: '0g',
      calories: '140',
      carbs: '10g',
      fat: '3.5g'
    },
    flavors: [
      { id: 'zesty-bbq', name: 'Smoked Hickory BBQ', color: '#c4451c', inStock: true, notes: 'Smoky mesquite paprika with tangy brown glaze' },
      { id: 'cheddar-jalapeno', name: 'Sharp Cheddar & Jalapeño', color: '#e69500', inStock: true, notes: 'Real aged cheddar with crisp green jalapeño heat' }
    ],
    sizes: [
      { id: '8pk', label: '8 BAGS (35G EACH)', weight: '280g total', servings: 8, price: 2159, pricePerServing: 270 }
    ],
    nutrition: {
      servingSize: '1 Bag (35g)',
      servingsPerContainer: 8,
      calories: 140,
      protein: 16,
      sugar: 0,
      totalFat: 3.5,
      carbohydrates: 10
    },
    inStock: true,
    dietaryTags: ['Baked, Not Fried', '16g Protein', 'No Trans Fat', 'Gluten-Free'],
    description: 'Crunchy popped chips made with potato and soy protein, seasoned with bold savory flavors.'
  },
  {
    id: 'overnight-power-oats',
    slug: 'overnight-power-oats',
    name: 'Apex Overnight Protein Oats',
    subtitle: 'Oats with whey protein and chia',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.89,
    reviewCount: 885,
    price: 3199,
    originalPrice: 3599,
    subscriptionPrice: 2719,
    image: IMAGES['Wide tub of Apex Overnight Power Oats with clean typography, flanked by oat flakes and roasted chia seed elements in ultra high definition.'] || IMAGES['Overhead shot of a jar of Apex supercharged pro-oats with chia seeds and maple pecan crumbles in clean athletic kitchen lighting'],
    galleryImages: [
      IMAGES['Wide tub of Apex Overnight Power Oats with clean typography, flanked by oat flakes and roasted chia seed elements in ultra high definition.'],
      IMAGES['Overhead shot of a jar of Apex supercharged pro-oats with chia seeds and maple pecan crumbles in clean athletic kitchen lighting'],
      IMAGES['Athletic breakfast bowl containing hot high protein rolled oats topped with dark chocolate chunks and sliced almonds on clean white countertop']
    ],
    macros: {
      protein: '28g',
      sugar: '2g',
      calories: '360',
      carbs: '45g',
      fat: '6g'
    },
    flavors: [
      { id: 'maple-pecan', name: 'Maple Pecan Toasted Crunch', color: '#b5651d', inStock: true, notes: 'Vermont pure maple extract with crunchy roasted pecans' },
      { id: 'dark-cacao-flax', name: 'Dark Chocolate Cacao Nib', color: '#3d2516', inStock: true, notes: 'Rich cacao nibs and organic golden flax seeds' }
    ],
    sizes: [
      { id: '1kg', label: '1 KG TUB (20 SERVINGS)', weight: '1,000g', servings: 20, price: 3199, pricePerServing: 160 }
    ],
    nutrition: {
      servingSize: '1/2 Cup Dry (50g)',
      servingsPerContainer: 20,
      calories: 360,
      protein: 28,
      sugar: 2,
      totalFat: 6,
      carbohydrates: 45
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['28g Protein'],
    description: 'Enjoy them hot in minutes or soak them overnight. 28g protein in every bowl.'
  },
  {
    id: 'creapure-creatine',
    slug: 'creapure-micronized-creatine',
    name: 'Creatine Powder 500g',
    subtitle: 'Plain, unflavored creatine',
    badge: 'Bestseller',
    badgeType: 'carbon',
    category: 'pre-workout',
    categoryLabel: 'Pre-Workout & Creatine',
    rating: 4.98,
    reviewCount: 3120,
    price: 2639,
    originalPrice: 3119,
    subscriptionPrice: 2243,
    image: IMAGES['Apex Creapure Micronized Creatine tub with clinical white and electric lime branding, laboratory beaker and molecular formula graphic backdrop.'] || IMAGES['Monochromatic technical tub of Creapure German Micronized Creatine powder with lab seals and Informed Sport certification badge on a clean background'],
    galleryImages: [
      IMAGES['Apex Creapure Micronized Creatine tub with clinical white and electric lime branding, laboratory beaker and molecular formula graphic backdrop.']
    ],
    macros: {
      protein: '0g',
      sugar: '0g',
      calories: '0',
      carbs: '0g',
      fat: '0g'
    },
    flavors: [
      { id: 'unflavored', name: 'Unflavored', color: '#f0f0f0', inStock: true, notes: 'No added flavor' }
    ],
    sizes: [
      { id: '500g', label: '500G TUB (100 SERVINGS)', weight: '500g', servings: 100, price: 2639, pricePerServing: 26 }
    ],
    nutrition: {
      servingSize: '1 Scoop (5g)',
      servingsPerContainer: 100,
      calories: 0,
      protein: 0,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 0
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: [],
    description: 'Fine creatine powder with no flavor. Mix one scoop into any drink.'
  },
  ...NEW_PRODUCTS,
  ...ASSET_PRODUCTS,
  ...SPOTLIGHT_PRODUCTS,
  ...BUNDLE_PRODUCTS
];

