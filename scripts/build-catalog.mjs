/**
 * Packs the product list and price rules from src/ into server/catalog.generated.mjs, so the
 * server works out every order's price itself. Runs with `npm run dev` and `npm run build`.
 */
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

export const buildCatalog = () =>
  build({
    absWorkingDir: root,
    stdin: {
      contents: `
        export { PRODUCTS } from './src/data/mockData';
        export { toProduct } from './src/utils/shopApi';
        export { canSubscribe, findPromo, priceCart, rupees } from './src/utils/pricing';
        export { amountDue, groupBySeller, paymentLink } from './src/utils/ordersApi';
        export { toWhatsApp } from './src/utils/whatsapp';
      `,
      resolveDir: root,
      loader: 'ts'
    },
    outfile: 'server/catalog.generated.mjs',
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
    logLevel: 'warning'
  });
