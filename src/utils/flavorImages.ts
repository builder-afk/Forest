import { SHOP_FLAVORS } from '../data/shopByFlavorsData';

// First match wins, so more specific flavours come before plain chocolate and vanilla.
const MATCHERS: [RegExp, string][] = [
  [/cookie/i, 'cookies-cream'],
  [/butterscotch/i, 'butterscotch'],
  [/caramel|dulce de leche/i, 'salted-caramel'],
  [/strawberr/i, 'strawberry-cream'],
  [/blueberr/i, 'blueberry-cheesecake'],
  [/mango/i, 'alphonso-mango'],
  [/rasmalai/i, 'rasmalai'],
  [/kulfi/i, 'malai-kulfi'],
  [/kesar|pista/i, 'kesar-pista'],
  [/coffee|espresso|mocha|cold brew/i, 'coffee'],
  [/choc|cocoa|cacao/i, 'chocolate'],
  [/vanilla/i, 'vanilla']
];

/** A photo for a flavour name, or undefined when we don't have a fitting one. */
export function getFlavorImage(name: string): string | undefined {
  const id = MATCHERS.find(([pattern]) => pattern.test(name))?.[1];
  return SHOP_FLAVORS.find((f) => f.id === id)?.image;
}
