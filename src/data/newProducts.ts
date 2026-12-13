import { Product } from '../types';
import extractedImages from './extracted_images.json';

const IMAGES = extractedImages as Record<string, string>;

export const NEW_PRODUCTS: Product[] = [
  {
    id: 'apex-native-whey',
    slug: 'apex-native-whey-isolate',
    name: 'Apex Native Whey Protein',
    subtitle: 'Whey protein made straight from milk',
    badge: 'Bestseller',
    badgeType: 'primary',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.98,
    reviewCount: 762,
    price: 5599,
    originalPrice: 6399,
    subscriptionPrice: 4759,
    image: '/images/products/apex-native-whey.jpg',
    galleryImages: [
      '/images/products/apex-native-whey.jpg'
    ],
    macros: {
      protein: '32g',
      bcaa: '6.2g',
      sugar: '0g',
      calories: '130',
      carbs: '< 1g',
      fat: '0.2g'
    },
    flavors: [
      { id: 'dark-cocoa', name: 'Double Dark Dutch Cocoa', color: '#2b1d16', accentColor: '#d4ff00', inStock: true, notes: 'Pure Ecuadorian cocoa with velvet finish',  },
      { id: 'vanilla-pod', name: 'French Vanilla Pod', color: '#e8dcba', accentColor: '#536600', inStock: true, notes: 'Bourbon vanilla bean essence',  },
      { id: 'unflavored-native', name: 'Unflavored', color: '#deded7', accentColor: '#006875', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '2lb', label: '2 LB TUB', weight: '2 lbs (908g)', servings: 28, price: 5599, originalPrice: 6399, pricePerServing: 200 },
      { id: '5lb', label: '5 LB TUB (BEST VALUE)', weight: '5 lbs (2.27kg)', servings: 70, price: 11199, originalPrice: 12799, pricePerServing: 160 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (32g)',
      servingsPerContainer: 70,
      calories: 130,
      protein: 32,
      bcaas: 6.2,
      sugar: 0,
      totalFat: 0.2,
      saturatedFat: 0,
      cholesterol: 2,
      sodium: 90,
      carbohydrates: 0.5,
      potassium: 180,
      calcium: 160,
    },
    isBestSeller: true,
    isNew: true,
    inStock: true,
    dietaryTags: ['Non-GMO', 'Gluten-Free', 'Lactose-Free'],
    description: 'A smooth whey protein made directly from fresh milk. 32g protein per scoop.',
  },
  {
    id: 'clear-vegan-peptides',
    slug: 'clear-vegan-pea-peptides',
    name: 'Clear Vegan Protein',
    subtitle: 'Light, juice-like pea protein',
    badge: 'Vegan',
    badgeType: 'secondary',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.91,
    reviewCount: 512,
    price: 3759,
    originalPrice: 4399,
    subscriptionPrice: 3195,
    image: '/images/products/clear-vegan-peptides.jpg',
    galleryImages: [
      '/images/products/clear-vegan-peptides.jpg'
    ],
    macros: {
      protein: '24g',
      bcaa: '4.8g',
      sugar: '0g',
      calories: '100',
      carbs: '1g',
      fat: '0g'
    },
    flavors: [
      { id: 'lime-yuzu', name: 'Electric Lime Yuzu', color: '#c6e838', inStock: true, notes: 'Tart Japanese yuzu citrus punch',  },
      { id: 'pink-guava', name: 'Pink Guava Splash', color: '#ff6b8b', inStock: true, notes: 'Refreshing tropical pink guava',  },
      { id: 'green-apple', name: 'Orchard Green Apple', color: '#88d438', inStock: true, notes: 'Crisp granny smith tartness',  }
    ],
    sizes: [
      { id: '1.5lb', label: '25 SERVINGS', weight: '1.3 lbs (600g)', servings: 25, price: 3759, originalPrice: 4399, pricePerServing: 150 }
    ],
    nutrition: {
      servingSize: '1 Scoop (24g)',
      servingsPerContainer: 25,
      calories: 100,
      protein: 24,
      bcaas: 4.8,
      sugar: 0,
      totalFat: 0,
      cholesterol: 0,
      sodium: 120,
      carbohydrates: 1
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Vegan', 'Dairy-Free', 'Gluten-Free', 'Soy-Free'],
    description: 'A plant protein that mixes clear and light, like fruit juice, with no milky texture.',
  },
  {
    id: 'apex-collagen-peptides',
    slug: 'apex-bovine-collagen-peptides',
    name: 'Collagen Powder',
    subtitle: 'Grass-fed collagen that dissolves easily',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.94,
    reviewCount: 684,
    price: 3439,
    originalPrice: 3999,
    subscriptionPrice: 2923,
    image: '/images/products/apex-collagen-peptides.jpg',
    galleryImages: [
      '/images/products/apex-collagen-peptides.jpg'
    ],
    macros: {
      protein: '20g',
      bcaa: '3.1g',
      sugar: '0g',
      calories: '80',
      carbs: '0g',
      fat: '0g'
    },
    flavors: [
      { id: 'unflavored-collagen', name: 'Unflavored', color: '#deded7', inStock: true, notes: 'No added flavor',  },
      { id: 'blackberry-hibiscus', name: 'Wild Blackberry Hibiscus', color: '#5e2348', inStock: true, notes: 'Floral blackberry',  }
    ],
    sizes: [
      { id: '1lb', label: '45 SERVINGS (450G)', weight: '1 lb (454g)', servings: 45, price: 3439, originalPrice: 3999, pricePerServing: 76 }
    ],
    nutrition: {
      servingSize: '1 Scoop (10g)',
      servingsPerContainer: 45,
      calories: 80,
      protein: 20,
      bcaas: 3.1,
      sugar: 0,
      totalFat: 0,
      cholesterol: 0,
      sodium: 50,
      carbohydrates: 0
    },
    inStock: true,
    dietaryTags: ['Grass-Fed', 'Keto-Friendly', 'Paleo-Friendly', 'Zero Sugar', 'Dairy-Free'],
    description: 'Unflavored and fruity collagen powder from grass-fed cows. Stir it into coffee, smoothies or water.',
  },
  {
    id: 'nitro-pre-workout',
    slug: 'nitro-pre-performance-matrix',
    name: 'Nitro Pre-Workout',
    subtitle: 'Strong pre-workout with 350mg caffeine',
    category: 'pre-workout',
    categoryLabel: 'Pre-Workout & Creatine',
    rating: 4.96,
    reviewCount: 1180,
    price: 3999,
    originalPrice: 4799,
    subscriptionPrice: 3399,
    image: '/images/products/nitro-pre-workout.jpg',
    galleryImages: [
      '/images/products/nitro-pre-workout.jpg'
    ],
    macros: {
      protein: '0g',
      sugar: '0g',
      calories: '5',
      carbs: '1g',
      fat: '0g'
    },
    flavors: [
      { id: 'blue-rocket', name: 'Blue Rocket Pop', color: '#1e88e5', inStock: true, notes: 'Cherry, lime, and blue raspberry chill',  },
      { id: 'sour-citrus', name: 'Sour Electric Citrus', color: '#d4ff00', inStock: true, notes: 'High-voltage sour lemon and lime',  },
      { id: 'blood-orange', name: 'Blood Orange Dragonfruit', color: '#e64a19', inStock: true, notes: 'Exotic citrus with crisp dragonfruit bite',  }
    ],
    sizes: [
      { id: '30srv', label: '30 SERVINGS', weight: '420g', servings: 30, price: 3999, originalPrice: 4799, pricePerServing: 133 }
    ],
    nutrition: {
      servingSize: '1 Scoop (14g)',
      servingsPerContainer: 30,
      calories: 5,
      protein: 0,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 1
    },
    isHighStim: true,
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['Vegan', 'Zero Sugar'],
    description: 'An energizing drink to have before training. High in caffeine: 350mg per serving.',
  },
  {
    id: 'apex-intra-eaas',
    slug: 'apex-fermented-intra-eaas',
    name: 'Workout Amino Drink Mix',
    subtitle: 'Fruity drink mix to sip while you train',
    category: 'pre-workout',
    categoryLabel: 'Pre-Workout & Creatine',
    rating: 4.89,
    reviewCount: 438,
    price: 3199,
    originalPrice: 3839,
    subscriptionPrice: 2719,
    image: '/images/products/apex-intra-eaas.jpg',
    galleryImages: [
      '/images/products/apex-intra-eaas.jpg'
    ],
    macros: {
      protein: '10g',
      bcaa: '7g',
      sugar: '0g',
      calories: '40',
      carbs: '0g',
      fat: '0g'
    },
    flavors: [
      { id: 'glacier-melon', name: 'Crisp Glacier Melon', color: '#4caf50', inStock: true, notes: 'Honeydew melon and icy spearmint',  },
      { id: 'island-pineapple', name: 'Pacific Island Pineapple', color: '#fbc02d', inStock: true, notes: 'Golden Maui sweet pineapple splash',  }
    ],
    sizes: [
      { id: '30srv', label: '30 SERVINGS', weight: '360g', servings: 30, price: 3199, originalPrice: 3839, pricePerServing: 106 }
    ],
    nutrition: {
      servingSize: '1 Scoop (12g)',
      servingsPerContainer: 30,
      calories: 40,
      protein: 10,
      bcaas: 7,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 0
    },
    inStock: true,
    dietaryTags: ['Zero Sugar', 'Gluten-Free'],
    description: 'A refreshing drink mix with 10g of amino acids and added minerals, made for long workouts.',
  },
  {
    id: 'cookie-dough-crunch-bars',
    slug: 'apex-cookie-dough-crunch-bars',
    name: 'Cookie Dough Crunch Bars',
    subtitle: 'Soft cookie dough with a chocolate coating',
    category: 'bars',
    categoryLabel: 'Protein Bars',
    rating: 4.97,
    reviewCount: 1420,
    price: 2959,
    originalPrice: 3439,
    subscriptionPrice: 2515,
    image: '/images/products/cookie-dough-crunch-bars.jpg',
    galleryImages: [
      '/images/products/cookie-dough-crunch-bars.jpg'
    ],
    macros: {
      protein: '22g',
      bcaa: '4.5g',
      sugar: '1g',
      calories: '210',
      carbs: '18g',
      fat: '6g'
    },
    flavors: [
      { id: 'cookie-dough', name: 'Chocolate Chip Cookie Dough', color: '#d2a679', inStock: true, notes: 'Warm vanilla cookie dough with chocolate crisps',  },
      { id: 'caramel-fudge', name: 'Salted Caramel Fudge', color: '#b27a3c', inStock: true, notes: 'Rich golden caramel with crunchy soy crisps',  },
      { id: 'birthday-cake', name: 'Birthday Cake Vanilla Crunch', color: '#f3e5ab', inStock: true, notes: 'Frosted white chocolate with rainbow crunch',  }
    ],
    sizes: [
      { id: '12pk', label: '12 BARS PER BOX', weight: '744g', servings: 12, price: 2959, originalPrice: 3439, pricePerServing: 246 }
    ],
    nutrition: {
      servingSize: '1 Bar (62g)',
      servingsPerContainer: 12,
      calories: 210,
      protein: 22,
      bcaas: 4.5,
      sugar: 1,
      totalFat: 6,
      saturatedFat: 2.5,
      carbohydrates: 18,
      dietaryFiber: 10
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['High Fiber', 'No Palm Oil'],
    description: 'A soft cookie dough center with crunchy protein crisps, covered in dark chocolate.',
  },
  {
    id: 'keto-collagen-crisps',
    slug: 'apex-keto-collagen-crisps',
    name: 'Savory Protein Crisps',
    subtitle: 'Crunchy baked crisps with 20g protein',
    badge: 'Keto',
    badgeType: 'secondary',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.88,
    reviewCount: 390,
    price: 2319,
    originalPrice: 2799,
    subscriptionPrice: 1971,
    image: IMAGES['Apex Pro-Popped Protein Chips 8 pack bags Zesty BBQ flavor styled with scattered crispy protein chips on clean white modern surface'],
    galleryImages: [
      IMAGES['Apex Pro-Popped Protein Chips 8 pack bags Zesty BBQ flavor styled with scattered crispy protein chips on clean white modern surface']
    ],
    macros: {
      protein: '20g',
      bcaa: '3.2g',
      sugar: '0g',
      calories: '140',
      carbs: '2g',
      fat: '5g'
    },
    flavors: [
      { id: 'bbq-mesquite', name: 'Smoked Mesquite BBQ', color: '#c0392b', inStock: true, notes: 'Smoky hickory and sweet paprika',  },
      { id: 'white-cheddar', name: 'Aged White Cheddar', color: '#f39c12', inStock: true, notes: 'Sharp 18-month Wisconsin white cheddar',  },
      { id: 'sea-salt', name: 'Sea Salt & Cracked Pepper', color: '#7f8c8d', inStock: true, notes: 'Coarse Mediterranean sea salt and tellicherry peppercorn',  }
    ],
    sizes: [
      { id: '8pk', label: '8 BAGS (38G EACH)', weight: '304g', servings: 8, price: 2319, originalPrice: 2799, pricePerServing: 290 }
    ],
    nutrition: {
      servingSize: '1 Bag (38g)',
      servingsPerContainer: 8,
      calories: 140,
      protein: 20,
      bcaas: 3.2,
      sugar: 0,
      totalFat: 5,
      carbohydrates: 2,
      dietaryFiber: 1
    },
    inStock: true,
    dietaryTags: ['Keto-Friendly', 'Grain-Free', 'Gluten-Free', 'Soy-Free', 'Baked, Not Fried'],
    description: 'Slow-baked savory crisps with 20g protein and only 1g net carbs per bag.',
  },
  {
    id: 'protein-lava-brownie',
    slug: 'apex-double-chocolate-protein-lava-brownie',
    name: 'Chocolate Lava Protein Brownie',
    subtitle: 'Gooey chocolate center, 20g protein',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.95,
    reviewCount: 890,
    price: 2799,
    originalPrice: 3199,
    subscriptionPrice: 2379,
    image: IMAGES['Apex Soft-Baked Protein Cookie box with broken cookie showing rich double chocolate fudge chunks on clean marble countertop'],
    galleryImages: [
      IMAGES['Apex Soft-Baked Protein Cookie box with broken cookie showing rich double chocolate fudge chunks on clean marble countertop']
    ],
    macros: {
      protein: '20g',
      bcaa: '4.2g',
      sugar: '1g',
      calories: '190',
      carbs: '16g',
      fat: '5g'
    },
    flavors: [
      { id: 'triple-choc', name: 'Molten Triple Chocolate', color: '#1a110d', inStock: true, notes: 'Dark cocoa cake with warm chocolate fudge center',  },
      { id: 'caramel-swirl', name: 'Salted Caramel Swirl', color: '#935116', inStock: true, notes: 'Dark fudge brownie swirled with golden caramel',  }
    ],
    sizes: [
      { id: '10pk', label: '10 BROWNIES PER BOX', weight: '600g', servings: 10, price: 2799, originalPrice: 3199, pricePerServing: 279 }
    ],
    nutrition: {
      servingSize: '1 Brownie (60g)',
      servingsPerContainer: 10,
      calories: 190,
      protein: 20,
      bcaas: 4.2,
      sugar: 1,
      totalFat: 5,
      carbohydrates: 16,
      dietaryFiber: 8
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Added Sugar', 'Non-GMO'],
    description: 'A soft chocolate brownie with a melting middle. Warm it for a few seconds before eating.',
  },
  {
    id: 'protein-pancake-mix',
    slug: 'apex-instant-protein-pancake-mix',
    name: 'Protein Pancake Mix',
    subtitle: 'Just add water',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.92,
    reviewCount: 715,
    price: 1999,
    originalPrice: 2399,
    subscriptionPrice: 1699,
    image: IMAGES['Apex Instant Pro-Oatmeal box with individual 10 single-serve packets Spiced Apple Cinnamon flavor in warm bright morning kitchen aesthetic'],
    galleryImages: [
      IMAGES['Apex Instant Pro-Oatmeal box with individual 10 single-serve packets Spiced Apple Cinnamon flavor in warm bright morning kitchen aesthetic']
    ],
    macros: {
      protein: '28g',
      bcaa: '5.2g',
      sugar: '2g',
      calories: '260',
      carbs: '32g',
      fat: '2.5g'
    },
    flavors: [
      { id: 'buttermilk', name: 'Golden Farmhouse Buttermilk', color: '#f5b041', inStock: true, notes: 'Classic fluffy diner-style buttermilk pancake',  },
      { id: 'blueberry-cinnamon', name: 'Blueberry Cinnamon Spice', color: '#5b2c6f', inStock: true, notes: 'Wild dried Maine blueberries with Ceylon cinnamon',  },
      { id: 'choc-chip', name: 'Dark Chocolate Chip Batter', color: '#2e1c14', inStock: true, notes: 'Melted dark chocolate bits folded into batter',  }
    ],
    sizes: [
      { id: '32oz', label: '32 OZ POUCH (16 SERVINGS)', weight: '908g', servings: 16, price: 1999, originalPrice: 2399, pricePerServing: 125 }
    ],
    nutrition: {
      servingSize: '2/3 Cup (57g mix)',
      servingsPerContainer: 16,
      calories: 260,
      protein: 28,
      bcaas: 5.2,
      sugar: 2,
      totalFat: 2.5,
      carbohydrates: 32,
      dietaryFiber: 5
    },
    inStock: true,
    dietaryTags: ['Whole Grain', 'Non-GMO', 'No Artificial Flavors'],
    description: 'Fluffy pancakes in about 3 minutes. Add water, whisk and cook. 28g protein per serving.',
  },
  {
    id: 'micronized-glutamine',
    slug: 'apex-micronized-fermented-glutamine',
    name: 'Apex Glutamine Powder',
    subtitle: 'Plain, unflavored glutamine',
    category: 'pre-workout',
    categoryLabel: 'Pre-Workout & Creatine',
    rating: 4.94,
    reviewCount: 480,
    price: 2399,
    originalPrice: 2959,
    subscriptionPrice: 2039,
    image: IMAGES['Monochromatic technical tub of Creapure German Micronized Creatine powder with lab seals and Informed Sport certification badge on a clean background'],
    galleryImages: [
      IMAGES['Monochromatic technical tub of Creapure German Micronized Creatine powder with lab seals and Informed Sport certification badge on a clean background']
    ],
    macros: {
      protein: '5g',
      sugar: '0g',
      calories: '20',
      carbs: '0g',
      fat: '0g'
    },
    flavors: [
      { id: 'pure-unflavored', name: 'Unflavored', color: '#f8f9fa', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '500g', label: '500G TUB (100 SERVINGS)', weight: '500g', servings: 100, price: 2399, originalPrice: 2959, pricePerServing: 24 }
    ],
    nutrition: {
      servingSize: '1 Teaspoon (5g)',
      servingsPerContainer: 100,
      calories: 20,
      protein: 5,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 0
    },
    inStock: true,
    dietaryTags: ['Vegan'],
    description: 'A fine, unflavored glutamine powder that mixes into any cold drink.',
  },
  {
    id: 'apex-hydration-matrix',
    slug: 'apex-electrolyte-hydration-matrix',
    name: 'Electrolyte Drink Mix',
    subtitle: 'Sodium, potassium and magnesium',
    category: 'pre-workout',
    categoryLabel: 'Pre-Workout & Creatine',
    rating: 4.97,
    reviewCount: 1340,
    price: 2639,
    originalPrice: 3199,
    subscriptionPrice: 2243,
    image: IMAGES['Clear Whey Hydrolysate Citrus translucent sports drink jar with glowing electric yellow-lime liquid inside, droplets of condensation, pristine white reflective backdrop.'],
    galleryImages: [
      IMAGES['Clear Whey Hydrolysate Citrus translucent sports drink jar with glowing electric yellow-lime liquid inside, droplets of condensation, pristine white reflective backdrop.']
    ],
    macros: {
      protein: '0g',
      sugar: '0g',
      calories: '10',
      carbs: '1g',
      fat: '0g'
    },
    flavors: [
      { id: 'citrus-lemon', name: 'Himalayan Citrus Lemon', color: '#f7dc6f', inStock: true, notes: 'Fresh squeezed California lemon with crisp salinity',  },
      { id: 'watermelon-salt', name: 'Watermelon Lime Salt', color: '#ec7063', inStock: true, notes: 'Sweet summer watermelon with key lime bite',  },
      { id: 'raw-unflavored', name: 'Unflavored', color: '#ebedef', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '30pk', label: '30 SINGLE-SERVE STICK PACKS', weight: '210g', servings: 30, price: 2639, originalPrice: 3199, pricePerServing: 88 }
    ],
    nutrition: {
      servingSize: '1 Stick Pack (7g)',
      servingsPerContainer: 30,
      calories: 10,
      protein: 0,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 1,
      sodium: 1000,
      potassium: 200
    },
    isBestSeller: true,
    inStock: true,
    dietaryTags: ['Zero Sugar', 'Keto-Friendly'],
    description: 'Single-serve sticks to mix with water on hot days or after a sweaty workout. No added sugar.',
  },
  {
    id: 'protein-almond-butter',
    slug: 'apex-high-protein-almond-butter',
    name: 'Protein Almond Macadamia Butter',
    subtitle: 'Stone-ground nut butter with whey',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.96,
    reviewCount: 625,
    price: 1519,
    originalPrice: 1839,
    subscriptionPrice: 1291,
    image: IMAGES['Apex Almond Butter Protein Bites resealable stand-up pouch Cinnamon Roll flavor with round nut butter bites displayed on pristine tabletop'],
    galleryImages: [
      IMAGES['Apex Almond Butter Protein Bites resealable stand-up pouch Cinnamon Roll flavor with round nut butter bites displayed on pristine tabletop']
    ],
    macros: {
      protein: '12g',
      bcaa: '2.5g',
      sugar: '1g',
      calories: '180',
      carbs: '6g',
      fat: '14g'
    },
    flavors: [
      { id: 'cinnamon-swirl', name: 'Roasted Cinnamon Swirl', color: '#b9770e', inStock: true, notes: 'Slow-roasted almonds with golden Ceylon cinnamon',  },
      { id: 'choc-drizzle', name: 'Dark Chocolate Drizzle', color: '#3e2723', inStock: true, notes: 'Stone-ground nut butter with dark cacao ribbons',  },
      { id: 'sea-salt-butter', name: 'Pure Sea Salt Crunch', color: '#d35400', inStock: true, notes: 'Crunchy stone-ground nut pieces with pink salt',  }
    ],
    sizes: [
      { id: '16oz', label: '16 OZ GLASS JAR (14 SERVINGS)', weight: '454g', servings: 14, price: 1519, originalPrice: 1839, pricePerServing: 108 }
    ],
    nutrition: {
      servingSize: '2 Tablespoons (32g)',
      servingsPerContainer: 14,
      calories: 180,
      protein: 12,
      bcaas: 2.5,
      sugar: 1,
      totalFat: 14,
      saturatedFat: 1.5,
      carbohydrates: 6,
      dietaryFiber: 4
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Palm Oil', 'Gluten-Free', 'Keto-Friendly'],
    description: 'Creamy almond and macadamia butter with added whey protein. 12g protein in two tablespoons.',
  },
  // ==========================================
  // 5 NEW HIGH-PROTEIN OATS FORMULATIONS
  // ==========================================
  {
    id: 'apex-steel-cut-pro-oats',
    slug: 'apex-clinical-steel-cut-protein-oats',
    name: 'Apex Steel-Cut Protein Oats',
    subtitle: 'Hearty whole-grain oats with whey',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.95,
    reviewCount: 388,
    price: 1999,
    originalPrice: 2399,
    subscriptionPrice: 1699,
    image: IMAGES['High tech box of 10 individual instant high protein oatmeal packets from Apex Fuel with spiced cinnamon aroma styling and pure studio aesthetic.'],
    galleryImages: [
      IMAGES['High tech box of 10 individual instant high protein oatmeal packets from Apex Fuel with spiced cinnamon aroma styling and pure studio aesthetic.'],
      IMAGES['Overhead shot of a jar of Apex supercharged pro-oats with chia seeds and maple pecan crumbles in clean athletic kitchen lighting']
    ],
    macros: {
      protein: '28g',
      bcaa: '4.5g',
      sugar: '1g',
      calories: '240',
      carbs: '38g',
      fat: '3g'
    },
    flavors: [
      { id: 'cinnamon-spice', name: 'Golden Ceylon Apple Cinnamon', color: '#b9770e', inStock: true, notes: 'Whole groats infused with warm Ceylon cinnamon and crisp dried apple bits',  },
      { id: 'pure-maple', name: 'Vermont Grade-A Dark Maple', color: '#795548', inStock: true, notes: 'Rich kettle-simmered dark amber maple sweetness',  },
      { id: 'unflavored-raw', name: 'Plain', color: '#deded7', inStock: true, notes: 'Simple unsweetened oats',  }
    ],
    sizes: [
      { id: '2lb', label: '2.2 LB TUB (20 SERVINGS)', weight: '1kg (2.2 lbs)', servings: 20, price: 1999, originalPrice: 2399, pricePerServing: 100 },
      { id: '4lb', label: '4.4 LB TUB (40 SERVINGS)', weight: '2kg (4.4 lbs)', servings: 40, price: 3599, originalPrice: 4399, pricePerServing: 90 }
    ],
    nutrition: {
      servingSize: '1 Scoop (50g)',
      servingsPerContainer: 20,
      calories: 240,
      protein: 28,
      bcaas: 4.5,
      sugar: 1,
      totalFat: 3,
      saturatedFat: 0.5,
      carbohydrates: 38,
      dietaryFiber: 6,
      sodium: 85
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Added Sugar', 'Non-GMO'],
    description: 'Chunky steel-cut oats with added whey protein for a filling breakfast.',
  },
  {
    id: 'apex-ancient-grain-chia-oats',
    slug: 'apex-ancient-grain-black-chia-pro-oats',
    name: 'Apex Ancient Grain & Chia Oats',
    subtitle: 'Spelt, quinoa and black chia',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.92,
    reviewCount: 274,
    price: 2159,
    originalPrice: 2639,
    subscriptionPrice: 1835,
    image: IMAGES['Bag of Apex High-Protein Granola Crunch Maple Pecan flavor with crunchy clusters poured into ceramic white bowl with fresh berries'],
    galleryImages: [
      IMAGES['Bag of Apex High-Protein Granola Crunch Maple Pecan flavor with crunchy clusters poured into ceramic white bowl with fresh berries'],
      IMAGES['Pouch packaging of Apex High-Protein Granola Crunch with visible clusters of pumpkin seeds and protein crisps against a graphite dark laboratory backdrop.']
    ],
    macros: {
      protein: '30g',
      bcaa: '5.0g',
      sugar: '2g',
      calories: '260',
      carbs: '42g',
      fat: '4g'
    },
    flavors: [
      { id: 'vanilla-almond', name: 'Madagascar Vanilla Roasted Almond', color: '#e8dcba', inStock: true, notes: 'Fragrant Bourbon vanilla with toasted almond slivers',  },
      { id: 'dark-cacao-nibs', name: 'Peruvian Cacao & Chia', color: '#3e2723', inStock: true, notes: 'Crushed raw Peruvian cacao nibs with whole black chia seeds',  }
    ],
    sizes: [
      { id: '2.5lb', label: '2.5 LB TUB (22 SERVINGS)', weight: '1.13kg (2.5 lbs)', servings: 22, price: 2159, originalPrice: 2639, pricePerServing: 98 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (55g)',
      servingsPerContainer: 22,
      calories: 260,
      protein: 30,
      bcaas: 5.0,
      sugar: 2,
      totalFat: 4,
      saturatedFat: 0.6,
      carbohydrates: 42,
      dietaryFiber: 8,
      potassium: 310
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['High Fiber', 'No Artificial Sweeteners'],
    description: 'Rolled spelt, quinoa flakes and black chia seeds with added protein.',
  },
  {
    id: 'apex-maple-pecan-crunch-oats',
    slug: 'apex-roasted-maple-pecan-crunch-pro-oats',
    name: 'Apex Maple Pecan Protein Oats',
    subtitle: 'Toasted oats with crunchy pecans',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.97,
    reviewCount: 429,
    price: 1919,
    originalPrice: 2319,
    subscriptionPrice: 1631,
    image: IMAGES['High-Protein Granola Crunch resealable clean athletic stand-up pouch, high resolution studio food pack shot with crisp white background and volt accents.'],
    galleryImages: [
      IMAGES['High-Protein Granola Crunch resealable clean athletic stand-up pouch, high resolution studio food pack shot with crisp white background and volt accents.'],
      IMAGES['Bag of Apex High-Protein Granola Crunch Maple Pecan flavor with crunchy clusters poured into ceramic white bowl with fresh berries']
    ],
    macros: {
      protein: '26g',
      bcaa: '4.2g',
      sugar: '2g',
      calories: '250',
      carbs: '36g',
      fat: '5g'
    },
    flavors: [
      { id: 'maple-pecan', name: 'Smoky Kettle Maple Pecan', color: '#b9770e', inStock: true, notes: 'Golden kettle-roasted oats with butter pecan crunch',  },
      { id: 'brown-sugar-cinnamon', name: 'Cinnamon Bark Crumb', color: '#8d6e63', inStock: true, notes: 'Like a spiced bakery crust',  }
    ],
    sizes: [
      { id: '2lb', label: '2 LB TUB (18 SERVINGS)', weight: '908g', servings: 18, price: 1919, originalPrice: 2319, pricePerServing: 106 },
      { id: '4lb', label: '4 LB TUB (36 SERVINGS)', weight: '1.81kg', servings: 36, price: 3439, originalPrice: 4159, pricePerServing: 95 }
    ],
    nutrition: {
      servingSize: '1 Cup Measured (52g)',
      servingsPerContainer: 18,
      calories: 250,
      protein: 26,
      bcaas: 4.2,
      sugar: 2,
      totalFat: 5,
      saturatedFat: 0.8,
      carbohydrates: 36,
      dietaryFiber: 5
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Gluten-Free'],
    description: 'Golden toasted oats with crushed roasted pecans and a warm maple flavor.',
  },
  {
    id: 'apex-overnight-wild-blueberry-oats',
    slug: 'apex-overnight-wild-blueberry-pro-oats',
    name: 'Apex Wild Blueberry Overnight Oats',
    subtitle: 'Oats with freeze-dried berries',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.94,
    reviewCount: 312,
    price: 2039,
    originalPrice: 2479,
    subscriptionPrice: 1734,
    image: IMAGES['Athletic high-protein meal tub of Apex Overnight Power Oats with green apple, cinnamon bark and chia seeds in dynamic modern packaging'],
    galleryImages: [
      IMAGES['Athletic high-protein meal tub of Apex Overnight Power Oats with green apple, cinnamon bark and chia seeds in dynamic modern packaging'],
      IMAGES['Meal prep layout showing three jars of prepared Apex high protein overnight oats with fresh berries on marble counter']
    ],
    macros: {
      protein: '27g',
      bcaa: '4.8g',
      sugar: '3g',
      calories: '230',
      carbs: '35g',
      fat: '2.5g'
    },
    flavors: [
      { id: 'wild-blueberry', name: 'Nordic Wild Bilberry Cream', color: '#3949ab', inStock: true, notes: 'Freeze-dried Arctic wild bilberries with rich churned sweet cream',  },
      { id: 'acai-blackberry', name: 'Patagonian Dark Berry', color: '#4a148c', inStock: true, notes: 'A dark berry blend with crisp rolled oats',  }
    ],
    sizes: [
      { id: '2.2lb', label: '2.2 LB TUB (20 SERVINGS)', weight: '1kg (2.2 lbs)', servings: 20, price: 2039, originalPrice: 2479, pricePerServing: 102 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (50g)',
      servingsPerContainer: 20,
      calories: 230,
      protein: 27,
      bcaas: 4.8,
      sugar: 3,
      totalFat: 2.5,
      saturatedFat: 0.4,
      carbohydrates: 35,
      dietaryFiber: 6,
      calcium: 180
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Added Sugar'],
    description: 'Creamy overnight oats with real freeze-dried berries and 27g protein.',
  },
  {
    id: 'apex-instant-morning-fuel-oats',
    slug: 'apex-instant-pro-oatmeal-express-packs',
    name: 'Apex Instant Protein Oatmeal Sachets',
    subtitle: 'Ready in 60 seconds',
    category: 'oats',
    categoryLabel: 'High-Protein Oats',
    rating: 4.98,
    reviewCount: 516,
    price: 1759,
    originalPrice: 2159,
    subscriptionPrice: 1495,
    image: IMAGES['Apex Overnight Power Oats large protein oatmeal tub, sleek modern branding, crisp white aesthetic with oats texture detail on neutral stone pedestal.'],
    galleryImages: [
      IMAGES['Apex Overnight Power Oats large protein oatmeal tub, sleek modern branding, crisp white aesthetic with oats texture detail on neutral stone pedestal.'],
      IMAGES['Athletic breakfast bowl containing hot high protein rolled oats topped with dark chocolate chunks and sliced almonds on clean white countertop']
    ],
    macros: {
      protein: '25g',
      bcaa: '4.0g',
      sugar: '1g',
      calories: '220',
      carbs: '32g',
      fat: '2g'
    },
    flavors: [
      { id: 'spiced-apple', name: 'Roasted Honeycrisp Apple & Cinnamon', color: '#d84315', inStock: true, notes: 'Dehydrated Honeycrisp apple dices with Saigon cinnamon bark',  },
      { id: 'golden-honey', name: 'Wildflower Honey Oat Crunch', color: '#ffb300', inStock: true, notes: 'Golden honey with toasted flaxseed',  },
      { id: 'cocoa-mocha', name: 'Dark Espresso Cocoa', color: '#4e342e', inStock: true, notes: 'Roasted Colombian espresso powder with Dutch dark cacao',  }
    ],
    sizes: [
      { id: '10pk', label: 'BOX OF 10 SACHETS (10 x 60g)', weight: '600g', servings: 10, price: 1759, originalPrice: 2159, pricePerServing: 176 },
      { id: '24pk', label: 'BOX OF 24 SACHETS (24 x 60g)', weight: '1.44kg', servings: 24, price: 3759, originalPrice: 4559, pricePerServing: 156 }
    ],
    nutrition: {
      servingSize: '1 Individual Sachet (60g)',
      servingsPerContainer: 10,
      calories: 220,
      protein: 25,
      bcaas: 4.0,
      sugar: 1,
      totalFat: 2,
      saturatedFat: 0.3,
      carbohydrates: 32,
      dietaryFiber: 5
    },
    isNew: true,
    inStock: true,
    dietaryTags: [],
    description: 'Single-serve oatmeal sachets. Add hot water, wait a minute and eat.',
  },

  // ==========================================
  // 5 NEW PROTEIN SNACK PACKS FORMULATIONS
  // ==========================================
  {
    id: 'apex-jalapeno-protein-puffs',
    slug: 'apex-high-protein-crispy-jalapeno-puffs',
    name: 'Apex Jalapeño Protein Puffs',
    subtitle: 'Baked puffs with cheddar and jalapeño',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.91,
    reviewCount: 342,
    price: 2239,
    originalPrice: 2799,
    subscriptionPrice: 1903,
    image: IMAGES['Multi-pack bags of Apex Popped Protein Chips in aerodynamic matte foil packaging with sea salt and jalapeno illustrations, shot in sharp editorial focus.'],
    galleryImages: [
      IMAGES['Multi-pack bags of Apex Popped Protein Chips in aerodynamic matte foil packaging with sea salt and jalapeno illustrations, shot in sharp editorial focus.'],
      IMAGES['High protein savory chips and sweet protein cookies in sleek foil snack pouches on pristine athletic gym floor bench']
    ],
    macros: {
      protein: '21g',
      bcaa: '3.8g',
      sugar: '0g',
      calories: '140',
      carbs: '3g',
      fat: '4g'
    },
    flavors: [
      { id: 'roasted-jalapeno', name: 'Fire-Roasted Jalapeño White Cheddar', color: '#2e7d32', inStock: true, notes: 'Medium pepper heat balanced with aged Vermont white cheddar',  },
      { id: 'nacho-sol', name: 'Smoked Paprika & Nutritional Yeast', color: '#e65100', inStock: true, notes: 'Savory vegan cheese-style zest with roasted pimentón',  }
    ],
    sizes: [
      { id: '8pk', label: '8-PACK BOX (8 x 45g BAGS)', weight: '360g', servings: 8, price: 2239, originalPrice: 2799, pricePerServing: 280 },
      { id: '16pk', label: '16-PACK CASE (16 x 45g BAGS)', weight: '720g', servings: 16, price: 3999, originalPrice: 5039, pricePerServing: 250 }
    ],
    nutrition: {
      servingSize: '1 Bag (45g)',
      servingsPerContainer: 8,
      calories: 140,
      protein: 21,
      bcaas: 3.8,
      sugar: 0,
      totalFat: 4,
      saturatedFat: 0.5,
      carbohydrates: 3,
      dietaryFiber: 2,
      sodium: 190
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Baked, Not Fried', 'Keto-Friendly', '21g Protein', 'Gluten-Free', 'No Trans Fat'],
    description: 'Crunchy oven-baked puffs tossed in white cheddar and fire-roasted jalapeño.',
  },
  {
    id: 'apex-bbq-popped-protein-chips',
    slug: 'apex-pro-popped-smoky-mesquite-bbq-chips',
    name: 'Apex Smoky BBQ Protein Chips',
    subtitle: 'Air-popped soy and whey chips',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.96,
    reviewCount: 468,
    price: 2399,
    originalPrice: 2880,
    subscriptionPrice: 2039,
    image: IMAGES['Apex Pro-Popped Protein Chips 8 pack bags Zesty BBQ flavor styled with scattered crispy protein chips on clean white modern surface'],
    galleryImages: [
      IMAGES['Apex Pro-Popped Protein Chips 8 pack bags Zesty BBQ flavor styled with scattered crispy protein chips on clean white modern surface'],
      IMAGES['High protein savory chips and sweet protein cookies in sleek foil snack pouches on pristine athletic gym floor bench']
    ],
    macros: {
      protein: '22g',
      bcaa: '4.0g',
      sugar: '1g',
      calories: '150',
      carbs: '4g',
      fat: '3.5g'
    },
    flavors: [
      { id: 'smoky-mesquite', name: 'Texas Hickory Mesquite BBQ', color: '#bf360c', inStock: true, notes: 'Authentic smokehouse spices with a touch of molasses sweetness',  },
      { id: 'sweet-chipotle', name: 'Sweet Amber Chili Chipotle', color: '#d84315', inStock: true, notes: 'Smoked jalapeño chili with organic monk fruit sweetness',  }
    ],
    sizes: [
      { id: '8pk', label: '8-PACK VARIETY BOX (8 x 40g)', weight: '320g', servings: 8, price: 2399, originalPrice: 2880, pricePerServing: 300 },
      { id: '16pk', label: '16-PACK BOX (16 x 40g)', weight: '640g', servings: 16, price: 4399, originalPrice: 5440, pricePerServing: 275 }
    ],
    nutrition: {
      servingSize: '1 Bag (40g)',
      servingsPerContainer: 8,
      calories: 150,
      protein: 22,
      bcaas: 4.0,
      sugar: 1,
      totalFat: 3.5,
      saturatedFat: 0.5,
      carbohydrates: 4,
      dietaryFiber: 3,
      sodium: 210
    },
    isNew: true,
    inStock: true,
    dietaryTags: [],
    description: 'Light, crunchy air-popped chips with a smoky barbecue seasoning.',
  },
  {
    id: 'apex-raw-choc-chip-cookie-dough-bites',
    slug: 'apex-raw-chocolate-chip-cookie-dough-bites',
    name: 'Apex Cookie Dough Protein Bites',
    subtitle: 'Almond butter and dark chocolate',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.93,
    reviewCount: 290,
    price: 1599,
    originalPrice: 1999,
    subscriptionPrice: 1359,
    image: IMAGES['Apex Almond Butter Protein Bites resealable stand-up pouch Cinnamon Roll flavor with round nut butter bites displayed on pristine tabletop'],
    galleryImages: [
      IMAGES['Apex Almond Butter Protein Bites resealable stand-up pouch Cinnamon Roll flavor with round nut butter bites displayed on pristine tabletop'],
      IMAGES['Artisanal soft-baked macro cookie with dark chocolate chips inside premium modern packaging from Apex Fuel, set against clean concrete studio background.']
    ],
    macros: {
      protein: '20g',
      bcaa: '3.6g',
      sugar: '2g',
      calories: '190',
      carbs: '8g',
      fat: '7g'
    },
    flavors: [
      { id: 'classic-choc-chip', name: 'Classic Brown Sugar Cookie Dough', color: '#795548', inStock: true, notes: 'Authentic bakery raw cookie dough flavor with dark cacao nibs',  },
      { id: 'birthday-cake', name: 'Vanilla Frosting & Sprinkles', color: '#ec407a', inStock: true, notes: 'Golden vanilla cake batter with colorful crisps',  }
    ],
    sizes: [
      { id: '8oz', label: 'RESEALABLE 8 OZ POUCH (6 SERVINGS)', weight: '227g', servings: 6, price: 1599, originalPrice: 1999, pricePerServing: 266 },
      { id: '3pk', label: '3-POUCH MULTI-PACK (18 SERVINGS)', weight: '681g', servings: 18, price: 4239, originalPrice: 5279, pricePerServing: 235 }
    ],
    nutrition: {
      servingSize: '4 Bites (38g)',
      servingsPerContainer: 6,
      calories: 190,
      protein: 20,
      bcaas: 3.6,
      sugar: 2,
      totalFat: 7,
      saturatedFat: 1.5,
      carbohydrates: 8,
      dietaryFiber: 4
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Added Sugar', 'Gluten-Free'],
    description: 'Bite-sized cookie dough balls made with almond butter, whey protein and dark chocolate.',
  },
  {
    id: 'apex-protein-wafer-crisps',
    slug: 'apex-quad-layer-chocolate-protein-wafer-crisps',
    name: 'Apex Chocolate Protein Wafers',
    subtitle: 'Light wafers with cocoa cream',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.89,
    reviewCount: 318,
    price: 2279,
    originalPrice: 2720,
    subscriptionPrice: 1938,
    image: IMAGES['Array of unwrapped chocolate and peanut butter crispy athletic protein bars arranged cleanly on white studio surface'],
    galleryImages: [
      IMAGES['Array of unwrapped chocolate and peanut butter crispy athletic protein bars arranged cleanly on white studio surface'],
      IMAGES['Box of 12 Apex Triple Crunch Protein Bars Dark Chocolate Peanut Butter displayed with one open bar revealing multi-layer crisp filling, modern studio photo']
    ],
    macros: {
      protein: '18g',
      bcaa: '3.2g',
      sugar: '1g',
      calories: '160',
      carbs: '6g',
      fat: '6g'
    },
    flavors: [
      { id: 'belgian-cocoa', name: 'Dark Belgian Chocolate Cream', color: '#2b1d16', inStock: true, notes: 'Crisp micro-wafers filled with silky Dutch cocoa protein mousse',  },
      { id: 'hazelnut-praline', name: 'Roasted Hazelnut Gianduja', color: '#6d4c41', inStock: true, notes: 'Piedmont roasted hazelnut butter cream layer',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 TWIN-PACKS (12 x 40g)', weight: '480g', servings: 12, price: 2279, originalPrice: 2720, pricePerServing: 190 }
    ],
    nutrition: {
      servingSize: '1 Twin-Pack (40g)',
      servingsPerContainer: 12,
      calories: 160,
      protein: 18,
      bcaas: 3.2,
      sugar: 1,
      totalFat: 6,
      saturatedFat: 2.0,
      carbohydrates: 6,
      dietaryFiber: 3
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Low Sugar'],
    description: 'Four thin, crispy wafer layers filled with smooth chocolate protein cream.',
  },
  {
    id: 'apex-soft-baked-macro-cookie',
    slug: 'apex-triple-dark-chocolate-macro-cookie',
    name: 'Apex Dark Chocolate Protein Cookie',
    subtitle: 'Soft-baked with 24g protein',
    category: 'snacks',
    categoryLabel: 'Snacks',
    rating: 4.97,
    reviewCount: 654,
    price: 2639,
    originalPrice: 3199,
    subscriptionPrice: 2243,
    image: IMAGES['Artisanal soft-baked macro cookie with dark chocolate chips inside premium modern packaging from Apex Fuel, set against clean concrete studio background.'],
    galleryImages: [
      IMAGES['Artisanal soft-baked macro cookie with dark chocolate chips inside premium modern packaging from Apex Fuel, set against clean concrete studio background.'],
      IMAGES['Soft-Baked Protein Cookie 12-pack retail box and single wrapper, fresh baked high protein snack presentation, minimal athletic branding in high-key photography.']
    ],
    macros: {
      protein: '24g',
      bcaa: '4.4g',
      sugar: '3g',
      calories: '220',
      carbs: '14g',
      fat: '6g'
    },
    flavors: [
      { id: 'triple-dark-chocolate', name: 'Dark Dutch Cacao Chunks', color: '#1a0e08', inStock: true, notes: 'Dense chocolate cookie dough loaded with melting 72% chocolate drops',  },
      { id: 'salted-caramel-pecan', name: 'Sea Salted Caramel Pecan', color: '#b9770e', inStock: true, notes: 'Soft brown butter cookie packed with buttery pecan chips',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 INDIVIDUAL COOKIES (12 x 75g)', weight: '900g', servings: 12, price: 2639, originalPrice: 3199, pricePerServing: 220 }
    ],
    nutrition: {
      servingSize: '1 Cookie (75g)',
      servingsPerContainer: 12,
      calories: 220,
      protein: 24,
      bcaas: 4.4,
      sugar: 3,
      totalFat: 6,
      saturatedFat: 2.5,
      carbohydrates: 14,
      dietaryFiber: 10,
      iron: 3.2
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['High Fiber', 'Non-GMO', '24g Protein', 'Soy-Free'],
    description: 'A thick, soft cookie full of dark chocolate, with 24g protein and added fiber.',
  },

  // ==========================================
  // 5 NEW CRISPY PROTEIN BARS FORMULATIONS
  // ==========================================
  {
    id: 'apex-peanut-butter-fudge-bar',
    slug: 'apex-crunch-roasted-peanut-butter-fudge-bar',
    name: 'Apex Peanut Butter Fudge Bar',
    subtitle: 'Roasted peanut butter and dark chocolate',
    badge: 'Bestseller',
    badgeType: 'primary',
    category: 'bars',
    categoryLabel: 'Protein Bars',
    rating: 4.98,
    reviewCount: 882,
    price: 2799,
    originalPrice: 3360,
    subscriptionPrice: 2379,
    image: IMAGES['Box of 12 Apex Triple Crunch Protein Bars Dark Chocolate Peanut Butter displayed with one open bar revealing multi-layer crisp filling, modern studio photo'],
    galleryImages: [
      IMAGES['Box of 12 Apex Triple Crunch Protein Bars Dark Chocolate Peanut Butter displayed with one open bar revealing multi-layer crisp filling, modern studio photo'],
      IMAGES['Apex triple crunch protein bar cut in half showing crisp protein puff layers and caramel center on minimalist white tabletop, commercial sports nutrition product photo']
    ],
    macros: {
      protein: '22g',
      bcaa: '4.8g',
      sugar: '1g',
      calories: '210',
      carbs: '12g',
      fat: '7g'
    },
    flavors: [
      { id: 'creamy-pb-fudge', name: 'Valdosta Roasted Peanut Butter', color: '#c67d00', inStock: true, notes: 'Golden Georgia roasted peanut butter with crisp whey puffs',  },
      { id: 'crunchy-almond-toffee', name: 'Toasted Almond Butter Crunch', color: '#8d6e63', inStock: true, notes: 'Slow-roasted almonds with brittle toffee crunch crisps',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 BARS (12 x 64g)', weight: '768g', servings: 12, price: 2799, originalPrice: 3360, pricePerServing: 234 },
      { id: '24pk', label: '24-BAR DUAL PACK (2 x 12PK)', weight: '1.54kg', servings: 24, price: 5039, originalPrice: 6399, pricePerServing: 210 }
    ],
    nutrition: {
      servingSize: '1 Bar (64g)',
      servingsPerContainer: 12,
      calories: 210,
      protein: 22,
      bcaas: 4.8,
      sugar: 1,
      totalFat: 7,
      saturatedFat: 2.0,
      carbohydrates: 12,
      dietaryFiber: 8,
      sodium: 140
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Trans Fat'],
    description: 'Crunchy protein crisps topped with roasted peanut butter and dipped in dark chocolate.',
  },
  {
    id: 'apex-white-choc-macadamia-bar',
    slug: 'apex-white-chocolate-macadamia-crunch-bar',
    name: 'Apex White Chocolate Macadamia Bar',
    subtitle: 'Roasted macadamias in white chocolate',
    category: 'bars',
    categoryLabel: 'Protein Bars',
    rating: 4.94,
    reviewCount: 395,
    price: 2959,
    originalPrice: 3520,
    subscriptionPrice: 2515,
    image: IMAGES['Apex triple crunch protein bar cut in half showing crisp protein puff layers and caramel center on minimalist white tabletop, commercial sports nutrition product photo'],
    galleryImages: [
      IMAGES['Apex triple crunch protein bar cut in half showing crisp protein puff layers and caramel center on minimalist white tabletop, commercial sports nutrition product photo'],
      IMAGES['Array of unwrapped chocolate and peanut butter crispy athletic protein bars arranged cleanly on white studio surface']
    ],
    macros: {
      protein: '21g',
      bcaa: '4.2g',
      sugar: '2g',
      calories: '215',
      carbs: '11g',
      fat: '8g'
    },
    flavors: [
      { id: 'white-macadamia', name: 'Hawaiian Macadamia & Pure Vanilla', color: '#f5f5dc', inStock: true, notes: 'Buttery roasted macadamia nuts with real cacao butter white coating',  },
      { id: 'white-pistachio', name: 'Sicilian Pistachio & Sea Salt', color: '#a5d6a7', inStock: true, notes: 'Crushed raw Sicilian pistachios with pink Himalayan salt',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 BARS (12 x 65g)', weight: '780g', servings: 12, price: 2959, originalPrice: 3520, pricePerServing: 246 }
    ],
    nutrition: {
      servingSize: '1 Bar (65g)',
      servingsPerContainer: 12,
      calories: 215,
      protein: 21,
      bcaas: 4.2,
      sugar: 2,
      totalFat: 8,
      saturatedFat: 3.0,
      carbohydrates: 11,
      dietaryFiber: 7
    },
    isNew: true,
    inStock: true,
    dietaryTags: [],
    description: 'Roasted macadamia nuts and crunchy protein crisps covered in white chocolate.',
  },
  {
    id: 'apex-salted-caramel-crisp-bar',
    slug: 'apex-sea-salt-dulce-de-leche-crisp-bar',
    name: 'Apex Salted Caramel Crisp Bar',
    subtitle: 'Gooey caramel and dark chocolate',
    category: 'bars',
    categoryLabel: 'Protein Bars',
    rating: 4.96,
    reviewCount: 524,
    price: 2799,
    originalPrice: 3360,
    subscriptionPrice: 2379,
    image: IMAGES['Modern display box of 12 Apex Triple Crunch Bars with high protein chocolate crisps visible in a cross-section bar render, high contrast studio lighting.'],
    galleryImages: [
      IMAGES['Modern display box of 12 Apex Triple Crunch Bars with high protein chocolate crisps visible in a cross-section bar render, high contrast studio lighting.'],
      IMAGES['Apex triple crunch protein bar cut in half showing crisp protein puff layers and caramel center on minimalist white tabletop, commercial sports nutrition product photo']
    ],
    macros: {
      protein: '20g',
      bcaa: '4.0g',
      sugar: '1g',
      calories: '205',
      carbs: '13g',
      fat: '6.5g'
    },
    flavors: [
      { id: 'salted-caramel', name: 'Maldon Sea Salt Dulce De Leche', color: '#c57d2a', inStock: true, notes: 'Gooey caramel ribbon sprinkled with flaky British Maldon sea salt',  },
      { id: 'espresso-caramel', name: 'Italian Espresso Caramel Swirl', color: '#5d4037', inStock: true, notes: 'Roasted dark roast espresso infused directly into the caramel core',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 BARS (12 x 62g)', weight: '744g', servings: 12, price: 2799, originalPrice: 3360, pricePerServing: 234 }
    ],
    nutrition: {
      servingSize: '1 Bar (62g)',
      servingsPerContainer: 12,
      calories: 205,
      protein: 20,
      bcaas: 4.0,
      sugar: 1,
      totalFat: 6.5,
      saturatedFat: 2.2,
      carbohydrates: 13,
      dietaryFiber: 8,
      sodium: 170
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Gluten-Free'],
    description: 'A gooey salted caramel layer over crunchy crisps, coated in dark chocolate.',
  },
  {
    id: 'apex-lemon-poppyseed-bar',
    slug: 'apex-glazed-lemon-poppyseed-crunch-bar',
    name: 'Apex Lemon Poppyseed Bar',
    subtitle: 'Zesty lemon with a sweet glaze',
    category: 'bars',
    categoryLabel: 'Protein Bars',
    rating: 4.91,
    reviewCount: 310,
    price: 2719,
    originalPrice: 3200,
    subscriptionPrice: 2311,
    image: IMAGES['Male athlete eating an Apex crisp protein bar on running track bleachers in morning sunrise light'],
    galleryImages: [
      IMAGES['Male athlete eating an Apex crisp protein bar on running track bleachers in morning sunrise light'],
      IMAGES['Modern display box of 12 Apex Triple Crunch Bars with high protein chocolate crisps visible in a cross-section bar render, high contrast studio lighting.']
    ],
    macros: {
      protein: '20g',
      bcaa: '3.9g',
      sugar: '2g',
      calories: '195',
      carbs: '12g',
      fat: '5g'
    },
    flavors: [
      { id: 'sorrento-lemon', name: 'Sorrento Lemon Glaze & Poppyseed', color: '#fbc02d', inStock: true, notes: 'Cold-pressed Italian lemon oil with nutty poppy seeds and sweet glaze',  },
      { id: 'key-lime-graham', name: 'Key Lime & Graham Crisp', color: '#c0ca33', inStock: true, notes: 'Tangy Florida key lime curd ribbon with golden gluten-free biscuit crunch',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 BARS (12 x 60g)', weight: '720g', servings: 12, price: 2719, originalPrice: 3200, pricePerServing: 226 }
    ],
    nutrition: {
      servingSize: '1 Bar (60g)',
      servingsPerContainer: 12,
      calories: 195,
      protein: 20,
      bcaas: 3.9,
      sugar: 2,
      totalFat: 5,
      saturatedFat: 1.8,
      carbohydrates: 12,
      dietaryFiber: 7
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Sucralose', 'Non-GMO'],
    description: 'A fresh lemon bar with poppy seeds, milk protein crisps and a sweet glaze.',
  },
  {
    id: 'apex-dark-cacao-peppermint-bar',
    slug: 'apex-85-dark-cacao-peppermint-bark-bar',
    name: 'Apex Dark Chocolate Peppermint Bar',
    subtitle: '85% dark chocolate with cool mint',
    category: 'bars',
    categoryLabel: 'Protein Bars',
    rating: 4.95,
    reviewCount: 441,
    price: 2879,
    originalPrice: 3439,
    subscriptionPrice: 2447,
    image: IMAGES['Box of 12 Apex Triple Crunch Protein Bars Dark Chocolate Peanut Butter displayed with one open bar revealing multi-layer crisp filling, modern studio photo'],
    galleryImages: [
      IMAGES['Box of 12 Apex Triple Crunch Protein Bars Dark Chocolate Peanut Butter displayed with one open bar revealing multi-layer crisp filling, modern studio photo'],
      IMAGES['Array of unwrapped chocolate and peanut butter crispy athletic protein bars arranged cleanly on white studio surface']
    ],
    macros: {
      protein: '22g',
      bcaa: '4.6g',
      sugar: '1g',
      calories: '205',
      carbs: '10g',
      fat: '6.5g'
    },
    flavors: [
      { id: 'peppermint-bark', name: 'Alpine Winter Peppermint Bark', color: '#1b5e20', inStock: true, notes: 'Steam-distilled Oregon peppermint oil folded into deep dark chocolate crisps',  },
      { id: 'black-cherry-cacao', name: 'Oregon Black Cherry Cacao', color: '#880e4f', inStock: true, notes: 'Tart dried black cherry pieces with deep 85% chocolate crunch',  }
    ],
    sizes: [
      { id: '12pk', label: 'BOX OF 12 BARS (12 x 64g)', weight: '768g', servings: 12, price: 2879, originalPrice: 3439, pricePerServing: 240 }
    ],
    nutrition: {
      servingSize: '1 Bar (64g)',
      servingsPerContainer: 12,
      calories: 205,
      protein: 22,
      bcaas: 4.6,
      sugar: 1,
      totalFat: 6.5,
      saturatedFat: 2.8,
      carbohydrates: 10,
      dietaryFiber: 8,
      iron: 2.8
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Keto-Friendly'],
    description: 'Rich dark chocolate with peppermint and a crunchy protein center.',
  },

  // ==========================================
  // 5 NEW WHEY & PLANT POWDERS FORMULATIONS
  // ==========================================
  {
    id: 'apex-irish-grass-fed-whey',
    slug: 'apex-100-irish-grass-fed-whey-concentrate',
    name: 'Apex Irish Grass-Fed Whey Protein',
    subtitle: 'Whey from grass-fed Irish cows',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.97,
    reviewCount: 712,
    price: 4399,
    originalPrice: 5199,
    subscriptionPrice: 3739,
    image: IMAGES['A 5lb heavy duty gusset bag of Apex Pro Whey Isolate Dark Belgian Cocoa Fudge with athletic volt accents and lab batch certificate badge'],
    galleryImages: [
      IMAGES['A 5lb heavy duty gusset bag of Apex Pro Whey Isolate Dark Belgian Cocoa Fudge with athletic volt accents and lab batch certificate badge'],
      IMAGES['Heavy-duty 5 pound bulk tub of Apex Pro Whey Isolate sports nutrition protein, premium industrial black container with high contrast volt lime lettering, clean minimalist white studio backdrop.']
    ],
    macros: {
      protein: '26g',
      bcaa: '5.8g',
      sugar: '1.5g',
      calories: '130',
      carbs: '2g',
      fat: '1.8g'
    },
    flavors: [
      { id: 'sweet-cream-vanilla', name: 'Irish Sweet Cream Vanilla', color: '#f5f5dc', inStock: true, notes: 'Golden churned sweet cream with fragrant vanilla bean pod',  },
      { id: 'rich-cocoa', name: 'Kerry Gold Cacao Fudge', color: '#3e2723', inStock: true, notes: 'European roasted cacao with deep whole-milk undertones',  },
      { id: 'unflavored-pasture', name: 'Unflavored', color: '#f5f5f5', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '2lb', label: '2 LB TUB (28 SERVINGS)', weight: '908g', servings: 28, price: 4399, originalPrice: 5199, pricePerServing: 157 },
      { id: '5lb', label: '5 LB TUB (70 SERVINGS)', weight: '2.27kg', servings: 70, price: 8799, originalPrice: 10399, pricePerServing: 126 }
    ],
    nutrition: {
      servingSize: '1 Scoop (32g)',
      servingsPerContainer: 28,
      calories: 130,
      protein: 26,
      bcaas: 5.8,
      sugar: 1.5,
      totalFat: 1.8,
      saturatedFat: 0.8,
      carbohydrates: 2,
      calcium: 160
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Grass-Fed'],
    description: 'A creamy whey protein made with milk from grass-fed cows in Ireland.',
  },
  {
    id: 'apex-bio-fermented-plant-isolate',
    slug: 'apex-bio-fermented-7-source-plant-isolate',
    name: 'Apex 7-Plant Protein',
    subtitle: 'A blend of peas, brown rice and seeds',
    badge: 'Vegan',
    badgeType: 'tertiary',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.93,
    reviewCount: 540,
    price: 4239,
    originalPrice: 5039,
    subscriptionPrice: 3603,
    image: IMAGES['Raw Plant Fuel botanical protein canister in earthy sage green and matte white packaging, clean studio setting with organic botanical accents and studio illumination.'],
    galleryImages: [
      IMAGES['Raw Plant Fuel botanical protein canister in earthy sage green and matte white packaging, clean studio setting with organic botanical accents and studio illumination.'],
      IMAGES['Matte dark olive and carbon black tub of Apex Raw Plant Fuel vegan protein powder, set on a modern architectural concrete surface with subtle plant shadows.']
    ],
    macros: {
      protein: '28g',
      bcaa: '5.2g',
      sugar: '0g',
      calories: '135',
      carbs: '1g',
      fat: '1.5g'
    },
    flavors: [
      { id: 'vanilla-chai-botanical', name: 'Vanilla Cardamom Spiced Chai', color: '#d7ccc8', inStock: true, notes: 'Crushed green cardamom pods with organic Bourbon vanilla and cinnamon',  },
      { id: 'salted-dark-cocoa', name: 'Roasted Cacao & Himalayan Salt', color: '#4e342e', inStock: true, notes: 'Dutch cocoa with a pinch of pink salt',  },
      { id: 'golden-turmeric', name: 'Ayurvedic Golden Chai Milk', color: '#ffd54f', inStock: true, notes: 'Turmeric with black pepper and ginger',  }
    ],
    sizes: [
      { id: '2.2lb', label: '2.2 LB TUB (30 SERVINGS)', weight: '1kg', servings: 30, price: 4239, originalPrice: 5039, pricePerServing: 142 },
      { id: '4.4lb', label: '4.4 LB TUB (60 SERVINGS)', weight: '2kg', servings: 60, price: 7759, originalPrice: 9199, pricePerServing: 130 }
    ],
    nutrition: {
      servingSize: '1 Scoop (34g)',
      servingsPerContainer: 30,
      calories: 135,
      protein: 28,
      bcaas: 5.2,
      sugar: 0,
      totalFat: 1.5,
      saturatedFat: 0.2,
      carbohydrates: 1,
      dietaryFiber: 2,
      iron: 4.5
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Vegan'],
    description: 'A smooth vegan protein that blends peas, brown rice and several kinds of seeds.',
  },
  {
    id: 'apex-egg-white-peptide-powder',
    slug: 'apex-crystalline-egg-white-peptide-isolate',
    name: 'Apex Egg White Protein',
    subtitle: 'Dairy-free protein from egg whites',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.96,
    reviewCount: 385,
    price: 4719,
    originalPrice: 5599,
    subscriptionPrice: 4011,
    image: IMAGES['Minimalist clinical supplement packaging of Apex Hydrolyzed Whey Isolate in a matte white tub with bold black typography, bright volt lime badge accent, displayed on a sterile concrete pedestal in soft studio lighting.'],
    galleryImages: [
      IMAGES['Minimalist clinical supplement packaging of Apex Hydrolyzed Whey Isolate in a matte white tub with bold black typography, bright volt lime badge accent, displayed on a sterile concrete pedestal in soft studio lighting.'],
      IMAGES['Modern sleek matte black tub of Apex Pro Whey Isolate Vanilla Bean on clean bright white concrete athletic studio stage with subtle yellow volt neon rim lighting, high resolution product photography']
    ],
    macros: {
      protein: '28g',
      bcaa: '5.6g',
      sugar: '0g',
      calories: '120',
      carbs: '< 1g',
      fat: '0g'
    },
    flavors: [
      { id: 'bourbon-vanilla', name: 'Bourbon French Vanilla Cream', color: '#fff9c4', inStock: true, notes: 'Silky smooth vanilla bean',  },
      { id: 'dutch-chocolate', name: 'Pure Dutch Chocolate Silk', color: '#3e2723', inStock: true, notes: 'Rich dark cocoa',  },
      { id: 'unflavored-albumen', name: 'Unflavored', color: '#fafafa', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '2lb', label: '2 LB TUB (28 SERVINGS)', weight: '908g', servings: 28, price: 4719, originalPrice: 5599, pricePerServing: 169 },
      { id: '4lb', label: '4 LB TUB (56 SERVINGS)', weight: '1.81kg', servings: 56, price: 8399, originalPrice: 9999, pricePerServing: 150 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (31g)',
      servingsPerContainer: 28,
      calories: 120,
      protein: 28,
      bcaas: 5.6,
      sugar: 0,
      totalFat: 0,
      saturatedFat: 0,
      carbohydrates: 0.5,
      sodium: 320,
      potassium: 380
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Dairy-Free', 'Lactose-Free', 'Keto-Friendly', 'Paleo-Friendly'],
    description: 'A dairy-free protein powder made from egg whites. Good for shakes and baking.',
  },
  {
    id: 'apex-hydrolyzed-collagen-whey-hybrid',
    slug: 'apex-collagen-whey-isolate-hybrid',
    name: 'Apex Collagen & Whey Protein',
    subtitle: '10g collagen and 20g whey',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.95,
    reviewCount: 620,
    price: 5039,
    originalPrice: 5999,
    subscriptionPrice: 4283,
    image: IMAGES['Clear modern supplement jar containing translucent light yellow Clear Whey Hydrolysate Citrus powder with fresh sliced lemons beside packaging, high key studio shot'],
    galleryImages: [
      IMAGES['Clear modern supplement jar containing translucent light yellow Clear Whey Hydrolysate Citrus powder with fresh sliced lemons beside packaging, high key studio shot'],
      IMAGES['Apex Clear Whey Hydrolysate 2lb tub Watermelon Splash flavor vibrant athletic studio lighting clean transparent packaging design']
    ],
    macros: {
      protein: '30g',
      bcaa: '5.4g',
      sugar: '0g',
      calories: '130',
      carbs: '0g',
      fat: '0.5g'
    },
    flavors: [
      { id: 'strawberry-hibiscus', name: 'Wild Alpine Strawberry & Hibiscus', color: '#e91e63', inStock: true, notes: 'Crisp and fruity',  },
      { id: 'citrus-tangerine', name: 'Crisp Sunburst Citrus', color: '#ff9800', inStock: true, notes: 'Bright sun-ripened orange and tangerine zest',  },
      { id: 'pure-unflavored', name: 'Unflavored', color: '#eeeeee', inStock: true, notes: 'No added flavor',  }
    ],
    sizes: [
      { id: '2.2lb', label: '2.2 LB TUB (30 SERVINGS)', weight: '1kg', servings: 30, price: 5039, originalPrice: 5999, pricePerServing: 168 }
    ],
    nutrition: {
      servingSize: '1 Scoop (33g)',
      servingsPerContainer: 30,
      calories: 130,
      protein: 30,
      bcaas: 5.4,
      sugar: 0,
      totalFat: 0.5,
      saturatedFat: 0,
      carbohydrates: 0
    },
    isNew: true,
    inStock: true,
    dietaryTags: [],
    description: 'Collagen and whey protein together in one easy scoop.',
  },
  {
    id: 'apex-dual-velocity-micellar-whey',
    slug: 'apex-dual-velocity-cfm-hybrid-whey-matrix',
    name: 'Apex Day & Night Whey Protein',
    subtitle: 'Half fast whey, half slow milk protein',
    category: 'powders',
    categoryLabel: 'Protein Powders',
    rating: 4.98,
    reviewCount: 789,
    price: 5359,
    originalPrice: 6399,
    subscriptionPrice: 4555,
    image: IMAGES['Matte midnight navy and graphite tub of Apex Night Micellar Casein, presented in deep calm lighting with sharp silver and volt typography.'],
    galleryImages: [
      IMAGES['Matte midnight navy and graphite tub of Apex Night Micellar Casein, presented in deep calm lighting with sharp silver and volt typography.'],
      IMAGES['Night Micellar Casein deep navy matte tub supplement with sleek minimalist typography, glowing accent light, high-end pharmaceutical fitness aesthetic on neutral concrete.']
    ],
    macros: {
      protein: '30g',
      bcaa: '6.0g',
      sugar: '0g',
      calories: '135',
      carbs: '1g',
      fat: '0.5g'
    },
    flavors: [
      { id: 'midnight-chocolate', name: 'Midnight Triple Dutch Chocolate', color: '#1f130e', inStock: true, notes: 'Dark cocoa, thick like pudding',  },
      { id: 'vanilla-custard', name: 'Bourbon Vanilla Custard', color: '#fff59d', inStock: true, notes: 'Silky warm vanilla pudding with sweet cream highlights',  },
      { id: 'banana-cream', name: 'Cavendish Banana Cream Pudding', color: '#ffee58', inStock: true, notes: 'Real ripe banana essence with rich bakery custard finish',  }
    ],
    sizes: [
      { id: '2.5lb', label: '2.5 LB TUB (32 SERVINGS)', weight: '1.13kg', servings: 32, price: 5359, originalPrice: 6399, pricePerServing: 167 },
      { id: '5lb', label: '5 LB TUB (64 SERVINGS)', weight: '2.27kg', servings: 64, price: 9999, originalPrice: 11999, pricePerServing: 156 }
    ],
    nutrition: {
      servingSize: '1 Rounded Scoop (35g)',
      servingsPerContainer: 32,
      calories: 135,
      protein: 30,
      bcaas: 6.0,
      sugar: 0,
      totalFat: 0.5,
      saturatedFat: 0.2,
      carbohydrates: 1,
      calcium: 290
    },
    isNew: true,
    inStock: true,
    dietaryTags: [],
    description: 'A creamy blend of fast and slow-digesting milk proteins for any time of day.',
  },
  // ==========================================
  // FUNCTIONAL & ENERGY DRINKS CATEGORY
  // (Energy Drinks, Protein Drinks & Probiotic Drinks)
  // ==========================================
  {
    id: 'apex-nitro-voltage-energy',
    slug: 'apex-nitro-voltage-nootropic-energy-drink',
    name: 'Apex Nitro Energy Drink',
    subtitle: 'Zero sugar, 200mg caffeine',
    category: 'drinks',
    categoryLabel: 'Drinks',
    rating: 4.97,
    reviewCount: 618,
    price: 2959,
    originalPrice: 3520,
    subscriptionPrice: 2515,
    image: '/images/products/apex-energy-drink.jpg',
    galleryImages: [
      '/images/products/apex-energy-drink.jpg',
      IMAGES['Clear Whey Hydrolysate Citrus translucent sports drink jar with glowing electric yellow-lime liquid inside, droplets of condensation, pristine white reflective backdrop.']
    ],
    macros: {
      protein: '0g',
      bcaa: '1.5g',
      sugar: '0g',
      calories: '10',
      carbs: '1g',
      fat: '0g'
    },
    flavors: [
      { id: 'electric-citrus', name: 'Electric Citrus Lime', color: '#c6ff00', inStock: true, notes: 'Sharp Key lime with zesty Meyer lemon and carbonated snap',  },
      { id: 'blue-raspberry', name: 'Hyper Blue Raspberry', color: '#00e5ff', inStock: true, notes: 'Refreshing mountain raspberry with clean crisp finish',  },
      { id: 'midnight-cherry', name: 'Obsidian Black Cherry', color: '#b71c1c', inStock: true, notes: 'Deep Bing cherry essence with subtle botanical bitters',  }
    ],
    sizes: [
      { id: '12pk', label: '12-CAN SLIM PACK (12 x 12 fl oz)', weight: '4.26L (9.4 lbs)', servings: 12, price: 2959, originalPrice: 3520, pricePerServing: 246 },
      { id: '24pk', label: '24-CAN PACK (24 x 12 fl oz)', weight: '8.52L (18.8 lbs)', servings: 24, price: 5519, originalPrice: 6720, pricePerServing: 230 }
    ],
    nutrition: {
      servingSize: '1 Can (355mL / 12 fl oz)',
      servingsPerContainer: 12,
      calories: 10,
      protein: 0,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 1,
      sodium: 120,
      potassium: 150
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Zero Sugar', 'Keto-Friendly'],
    description: 'A fizzy, zero-sugar energy drink. Contains 200mg caffeine per can.',
  },
  {
    id: 'apex-clean-sparkling-adaptogen',
    slug: 'apex-clean-energy-sparkling-adaptogen',
    name: 'Apex Sparkling Herbal Energy Drink',
    subtitle: 'Sparkling drink with guayusa and ginseng',
    category: 'drinks',
    categoryLabel: 'Drinks',
    rating: 4.93,
    reviewCount: 382,
    price: 2799,
    originalPrice: 3360,
    subscriptionPrice: 2379,
    image: IMAGES['Clear Whey Hydrolysate Citrus translucent sports drink jar with glowing electric yellow-lime liquid inside, droplets of condensation, pristine white reflective backdrop.'],
    galleryImages: [
      IMAGES['Clear Whey Hydrolysate Citrus translucent sports drink jar with glowing electric yellow-lime liquid inside, droplets of condensation, pristine white reflective backdrop.'],
      '/images/products/apex-energy-drink.jpg'
    ],
    macros: {
      protein: '0g',
      sugar: '0g',
      calories: '5',
      carbs: '0g',
      fat: '0g'
    },
    flavors: [
      { id: 'blood-orange-yuzu', name: 'Blood Orange Yuzu', color: '#ff6d00', inStock: true, notes: 'Sicilian blood orange with fragrant Japanese yuzu zest',  },
      { id: 'passionfruit-guava', name: 'Amazonian Passionfruit', color: '#ff4081', inStock: true, notes: 'Tropical passionfruit and guava blossom notes',  }
    ],
    sizes: [
      { id: '12pk', label: '12-CAN PACK (12 x 12 fl oz)', weight: '4.26L', servings: 12, price: 2799, originalPrice: 3360, pricePerServing: 234 }
    ],
    nutrition: {
      servingSize: '1 Can (355mL / 12 fl oz)',
      servingsPerContainer: 12,
      calories: 5,
      protein: 0,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 0,
      sodium: 140,
      potassium: 180
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Zero Sugar'],
    description: 'A lightly sparkling drink made with guayusa leaves and ginseng.',
  },
  {
    id: 'apex-rtd-whey-isolate-shake',
    slug: 'apex-rtd-cold-filtered-isolate-shake',
    name: 'Apex Ready-to-Drink Protein Shake',
    subtitle: 'Just chill and drink',
    badge: '32g protein',
    badgeType: 'primary',
    category: 'drinks',
    categoryLabel: 'Drinks',
    rating: 4.98,
    reviewCount: 924,
    price: 3599,
    originalPrice: 4160,
    subscriptionPrice: 3059,
    image: '/images/products/apex-protein-drink.jpg',
    galleryImages: [
      '/images/products/apex-protein-drink.jpg',
      IMAGES['Athletic protein shaker bottle with creamy isolate shake inside, gym chalk and kettlebells softly blurred in background, high contrast editorial']
    ],
    macros: {
      protein: '32g',
      bcaa: '6.2g',
      sugar: '0g',
      calories: '150',
      carbs: '2g',
      fat: '1.5g'
    },
    flavors: [
      { id: 'dark-chocolate-silk', name: 'Double Dutch Dark Chocolate Silk', color: '#2b1d16', inStock: true, notes: 'European cold-pressed cocoa with thick velvet milkshake texture',  },
      { id: 'madagascar-vanilla', name: 'Bourbon Madagascar Vanilla Cream', color: '#fff8e1', inStock: true, notes: 'Aromatic Bourbon vanilla pod essence with creamy dairy finish',  },
      { id: 'cold-brew-latte', name: 'Nitro Cold Brew Mocha', color: '#3e2723', inStock: true, notes: 'Single-origin Colombian cold brew coffee with dark chocolate notes',  }
    ],
    sizes: [
      { id: '12pk', label: '12-BOTTLE CASE (12 x 14 fl oz / 414mL)', weight: '4.97L', servings: 12, price: 3599, originalPrice: 4160, pricePerServing: 300 },
      { id: '24pk', label: '24-BOTTLE DUAL CASE', weight: '9.94L', servings: 24, price: 6639, originalPrice: 7920, pricePerServing: 276 }
    ],
    nutrition: {
      servingSize: '1 Bottle (414mL / 14 fl oz)',
      servingsPerContainer: 12,
      calories: 150,
      protein: 32,
      bcaas: 6.2,
      sugar: 0,
      totalFat: 1.5,
      carbohydrates: 2,
      calcium: 420,
      potassium: 360
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Lactose-Free', 'No Added Sugar', 'Keto-Friendly'],
    description: 'A creamy ready-to-drink shake with 32g protein, no added sugar and no lactose.',
  },
  {
    id: 'apex-clear-protein-hydrator-rtd',
    slug: 'apex-clear-isolate-protein-hydrator-rtd',
    name: 'Apex Clear Protein Water',
    subtitle: 'Fruity protein drink with coconut water',
    category: 'drinks',
    categoryLabel: 'Drinks',
    rating: 4.94,
    reviewCount: 452,
    price: 3199,
    originalPrice: 3840,
    subscriptionPrice: 2719,
    image: '/images/products/apex-protein-drink.jpg',
    galleryImages: [
      '/images/products/apex-protein-drink.jpg'
    ],
    macros: {
      protein: '20g',
      bcaa: '4.5g',
      sugar: '0g',
      calories: '90',
      carbs: '1g',
      fat: '0g'
    },
    flavors: [
      { id: 'watermelon-ice', name: 'Crisp Watermelon Ice', color: '#e91e63', inStock: true, notes: 'Sun-ripened summer watermelon with cool cucumber undertones',  },
      { id: 'lemon-lime-quencher', name: 'Electric Lemon Lime', color: '#c6ff00', inStock: true, notes: 'Bright citrus with a pinch of pink salt',  },
      { id: 'tropical-punch', name: 'Hawaiian Island Punch', color: '#ff5722', inStock: true, notes: 'Pineapple, passionfruit, and guava fruit essence',  }
    ],
    sizes: [
      { id: '12pk', label: '12-BOTTLE CASE (12 x 16 fl oz / 473mL)', weight: '5.67L', servings: 12, price: 3199, originalPrice: 3840, pricePerServing: 266 }
    ],
    nutrition: {
      servingSize: '1 Bottle (473mL / 16 fl oz)',
      servingsPerContainer: 12,
      calories: 90,
      protein: 20,
      bcaas: 4.5,
      sugar: 0,
      totalFat: 0,
      carbohydrates: 1,
      sodium: 160,
      potassium: 220
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['20g Protein', 'Gluten-Free'],
    description: 'A light, fruity protein drink with 20g protein and real coconut water.',
  },
  {
    id: 'apex-bio-culture-gut-recovery',
    slug: 'apex-bio-culture-probiotic-recovery-tonic',
    name: 'Apex Probiotic Drink',
    subtitle: 'Lightly fizzy, with live cultures',
    category: 'drinks',
    categoryLabel: 'Drinks',
    rating: 4.96,
    reviewCount: 528,
    price: 3119,
    originalPrice: 3680,
    subscriptionPrice: 2651,
    image: '/images/products/apex-probiotic-drink.jpg',
    galleryImages: [
      '/images/products/apex-probiotic-drink.jpg',
      IMAGES['Clear modern supplement jar containing translucent light yellow Clear Whey Hydrolysate Citrus powder with fresh sliced lemons beside packaging, high key studio shot']
    ],
    macros: {
      protein: '5g',
      sugar: '1g',
      calories: '30',
      carbs: '3g',
      fat: '0g'
    },
    flavors: [
      { id: 'pink-grapefruit', name: 'Sparkling Ruby Red Grapefruit', color: '#f06292', inStock: true, notes: 'Bittersweet grapefruit with light bubbles',  },
      { id: 'ginger-lemongrass', name: 'Crisp Ginger Lemongrass', color: '#dce775', inStock: true, notes: 'Warm ginger root warmth balanced with fresh crushed lemongrass',  },
      { id: 'blackberry-sage', name: 'Wild Mountain Blackberry Sage', color: '#4a148c', inStock: true, notes: 'Ripe tart blackberries with earthy botanical French sage',  }
    ],
    sizes: [
      { id: '12pk', label: '12-CAN CASE (12 x 12 fl oz / 355mL)', weight: '4.26L', servings: 12, price: 3119, originalPrice: 3680, pricePerServing: 260 }
    ],
    nutrition: {
      servingSize: '1 Can (355mL / 12 fl oz)',
      servingsPerContainer: 12,
      calories: 30,
      protein: 5,
      sugar: 1,
      totalFat: 0,
      carbohydrates: 3,
      dietaryFiber: 4,
      sodium: 65
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['Low Sugar'],
    description: 'A lightly fizzy drink with live cultures and prebiotic fiber.',
  },
  {
    id: 'apex-fermented-botanical-tonic',
    slug: 'apex-fermented-botanical-probiotic-tonic',
    name: 'Apex Ginger & Apple Cider Drink',
    subtitle: 'Ginger, turmeric and apple cider vinegar',
    category: 'drinks',
    categoryLabel: 'Drinks',
    rating: 4.92,
    reviewCount: 314,
    price: 2959,
    originalPrice: 3520,
    subscriptionPrice: 2515,
    image: '/images/products/apex-probiotic-drink.jpg',
    galleryImages: [
      '/images/products/apex-probiotic-drink.jpg'
    ],
    macros: {
      protein: '0g',
      sugar: '2g',
      calories: '25',
      carbs: '5g',
      fat: '0g'
    },
    flavors: [
      { id: 'spicy-ginger-citrus', name: 'Cold-Pressed Peruvian Ginger Citrus', color: '#f57f17', inStock: true, notes: 'Fiery organic ginger juice with crisp Meyer lemon and pink salt',  },
      { id: 'pomegranate-elderberry', name: 'Pomegranate Elderberry', color: '#880e4f', inStock: true, notes: 'Dark elderberry with tangy pomegranate',  }
    ],
    sizes: [
      { id: '12pk', label: '12-BOTTLE CASE (12 x 10 fl oz / 295mL)', weight: '3.54L', servings: 12, price: 2959, originalPrice: 3520, pricePerServing: 246 }
    ],
    nutrition: {
      servingSize: '1 Bottle (295mL / 10 fl oz)',
      servingsPerContainer: 12,
      calories: 25,
      protein: 0,
      sugar: 2,
      totalFat: 0,
      carbohydrates: 5,
      dietaryFiber: 2,
      sodium: 80,
      potassium: 190
    },
    isNew: true,
    inStock: true,
    dietaryTags: ['No Artificial Ingredients', 'Non-GMO'],
    description: 'A tangy drink made with apple cider vinegar, fresh ginger and turmeric.',
  }
];
