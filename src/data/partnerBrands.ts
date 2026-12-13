import { IMAGES } from './mockData';
import { Product } from '../types';

export interface PartnerBrand {
  id: string; // slug for URL, e.g. 'apex-performance-labs'
  aliases?: string[]; // e.g. ['apex-labs', 'apex']
  name: string;
  tag: string;
  code: string;
  discountPercentage: number;
  rating: string;
  reviewCount: number;
  icon: string;
  image: string;
  bio: string;
  /** The products this brand sells. Left out for Apex, which sells everything named "Apex". */
  productIds?: string[];
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'apex-performance-labs',
    aliases: ['apex-labs', 'apex', 'flagship'],
    name: 'Apex Nutrition',
    tag: 'Everyday protein and fitness basics',
    code: 'APEX20',
    discountPercentage: 20,
    rating: '4.98',
    reviewCount: 1420,
    icon: 'AN',
    image: IMAGES['Massive 5lb tub of high-performance Apex Pro Whey Isolate in athletic obsidian packaging with vibrant volt green accents, set on an engineered concrete testing platform.'] || IMAGES['Apex Pro Whey Isolate Tub 5lb'],
    bio: 'Apex makes everyday whey protein, creatine, bars and oats. A good place to start if you are new to protein.'
  },
  {
    id: 'kinetix-bio-fuel',
    productIds: [
      'apex-intra-eaas',
      'apex-hydration-matrix',
      'asset-drinks-13',
      'asset-drinks-8',
      'apex-nitro-voltage-energy',
      'apex-clean-sparkling-adaptogen',
      'asset-bars-1',
      'asset-bars-7',
      'apex-peanut-butter-fudge-bar',
      'triple-crunch-bars'
    ],
    aliases: ['kinetix', 'endurance'],
    name: 'Kinetix Energy',
    tag: 'Fuel for long workouts',
    code: 'KINETIX15',
    discountPercentage: 15,
    rating: '4.91',
    reviewCount: 984,
    icon: 'KE',
    image: IMAGES['Male athlete eating an Apex crisp protein bar on running track bleachers in morning sunrise light'],
    bio: 'Drink mixes, bars and energy drinks for runners, cyclists and anyone who trains for longer.'
  },
  {
    id: 'ironcore-strength-labs',
    productIds: [
      'apex-pro-whey',
      'apex-native-whey',
      'apex-hydrolyzed-whey',
      'apex-irish-grass-fed-whey',
      'asset-powders-10',
      'asset-powders-19',
      'creapure-creatine',
      'micronized-glutamine'
    ],
    aliases: ['ironcore', 'strength-labs', 'powerlifting'],
    name: 'IronCore Strength',
    tag: 'Protein and creatine for strength',
    code: 'IRON25',
    discountPercentage: 25,
    rating: '4.95',
    reviewCount: 1128,
    icon: 'IS',
    image: IMAGES['Heavy-duty 5 pound bulk tub of Apex Pro Whey Isolate sports nutrition protein, premium industrial black container with high contrast volt lime lettering, clean minimalist white studio backdrop.'],
    bio: 'Big tubs of whey protein and creatine for people who lift weights.'
  },
  {
    id: 'hydropure-bio-peptides',
    productIds: [
      'clear-whey-hydrolysate',
      'clear-vegan-peptides',
      'apex-collagen-peptides',
      'apex-hydrolyzed-collagen-whey-hybrid',
      'asset-powders-1',
      'asset-drinks-1',
      'apex-clear-protein-hydrator-rtd'
    ],
    aliases: ['hydropure', 'clear-whey', 'peptides'],
    name: 'HydroPure',
    tag: 'Clear protein and collagen',
    code: 'HYDRO20',
    discountPercentage: 20,
    rating: '4.96',
    reviewCount: 890,
    icon: 'HP',
    image: IMAGES['Clear modern supplement jar containing translucent light yellow Clear Whey Hydrolysate Citrus powder with fresh sliced lemons beside packaging, high key studio shot'],
    bio: 'Light, juice-like protein drinks and collagen powders.'
  },
  {
    id: 'nocturnal-sleep-labs',
    productIds: [
      'night-micellar-casein',
      'asset-powders-5',
      'apex-dual-velocity-micellar-whey'
    ],
    aliases: ['nocturnal', 'casein', 'sleep-labs'],
    name: 'Nocturnal',
    tag: 'Night-time protein',
    code: 'NOCTURN15',
    discountPercentage: 15,
    rating: '4.94',
    reviewCount: 654,
    icon: 'NO',
    image: IMAGES['Night Micellar Casein deep navy matte tub supplement with sleek minimalist typography, glowing accent light, high-end pharmaceutical fitness aesthetic on neutral concrete.'],
    bio: 'Creamy, slow-digesting protein shakes to have in the evening.'
  },
  {
    id: 'origin-power-oats',
    productIds: [
      'overnight-power-oats',
      'apex-steel-cut-pro-oats',
      'apex-ancient-grain-chia-oats',
      'apex-maple-pecan-crunch-oats',
      'apex-overnight-wild-blueberry-oats',
      'apex-instant-morning-fuel-oats',
      'asset-oats-3',
      'asset-oats-8',
      'asset-oats-9',
      'asset-oats-10',
      'protein-pancake-mix'
    ],
    aliases: ['origin', 'oats', 'power-oats'],
    name: 'Origin Power Oats',
    tag: 'Protein oats and breakfast',
    code: 'ORIGIN20',
    discountPercentage: 20,
    rating: '4.93',
    reviewCount: 542,
    icon: 'OP',
    image: IMAGES['Athletic high-protein meal tub of Apex Overnight Power Oats with green apple, cinnamon bark and chia seeds in dynamic modern packaging'],
    bio: 'Wholesome oats with added protein, ready hot in minutes or overnight in the fridge.'
  },
  {
    id: 'zenith-velocity-drinks',
    productIds: [
      'apex-rtd-whey-isolate-shake',
      'asset-drinks-3',
      'apex-clear-protein-hydrator-rtd',
      'asset-drinks-1',
      'apex-nitro-voltage-energy',
      'asset-drinks-6',
      'asset-drinks-14',
      'apex-clean-sparkling-adaptogen',
      'apex-bio-culture-gut-recovery',
      'apex-fermented-botanical-tonic'
    ],
    aliases: ['zenith', 'drinks', 'velocity-drinks'],
    name: 'Zenith Velocity Drinks',
    tag: 'Ready-to-drink shakes and energy drinks',
    code: 'ZENITH25',
    discountPercentage: 25,
    rating: '4.97',
    reviewCount: 812,
    icon: 'ZV',
    image: '/images/products/apex-energy-drink.jpg',
    bio: 'Protein shakes, energy drinks and probiotic drinks. Just chill and enjoy.'
  },
  {
    id: 'nitro-stim-labs',
    productIds: [
      'nitro-pre-workout',
      'apex-nitro-voltage-energy',
      'asset-drinks-6',
      'asset-drinks-14'
    ],
    aliases: ['nitro', 'pre-workout', 'stim-labs', 'nitro-labs'],
    name: 'Nitro Pre-Workout',
    tag: 'Pre-workout drinks',
    code: 'NITRO30',
    discountPercentage: 30,
    rating: '4.96',
    reviewCount: 760,
    icon: 'NP',
    image: '/images/products/nitro-pre-workout.jpg',
    bio: 'Energizing pre-workout drink mixes in fruity flavors.'
  }
];

export const getPartnerBrandById = (idOrSlug: string): PartnerBrand | undefined => {
  const normalized = idOrSlug.toLowerCase().trim();
  return PARTNER_BRANDS.find(
    (b) => b.id === normalized || (b.aliases && b.aliases.includes(normalized))
  );
};

/** Whether a built-in brand sells a product. Used by its storefront and its discount code. */
export const brandSells = (brand: PartnerBrand, product: Product): boolean => {
  if (product.shop) return false;
  return brand.productIds ? brand.productIds.includes(product.id) : product.name.startsWith('Apex ');
};
