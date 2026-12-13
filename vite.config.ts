import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
// @ts-ignore -- plain JS module shared with the production server
import { buildCatalog } from './scripts/build-catalog.mjs';
// @ts-ignore -- plain JS module shared with the production server
import { handleAccountApi } from './server/accountApi.mjs';
// @ts-ignore -- plain JS module shared with the production server
import { handleOrdersApi, startRepeatOrders } from './server/ordersApi.mjs';
// @ts-ignore -- plain JS module shared with the production server
import { handleShopApi } from './server/shopApi.mjs';
// @ts-ignore -- plain JS module shared with the production server
import { handleReviewApi } from './server/reviewApi.mjs';
// @ts-ignore -- plain JS module shared with the production server
import { handleOwnerApi } from './server/ownerApi.mjs';

// Serves the shop, account and order APIs from `npm run dev` and `npm run preview`, so no second process is needed.
const mountApi = (server: { middlewares: { use: (fn: any) => void } }) => {
  startRepeatOrders();
  server.middlewares.use(async (req: any, res: any, next: () => void) => {
    for (const handle of [handleAccountApi, handleOrdersApi, handleShopApi, handleReviewApi, handleOwnerApi]) {
      if (await handle(req, res)) return;
    }
    next();
  });
};
const api = (): Plugin => ({
  name: 'forest-api',
  configureServer: mountApi,
  configurePreviewServer: mountApi,
  // Give the server the current products and prices
  buildStart: async () => {
    await buildCatalog();
  },
  handleHotUpdate: async ({ file }) => {
    if (/\/src\/(data|utils)\//.test(file)) await buildCatalog();
  }
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), api()],
  server: {
    port: 5173,
    host: true
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('src/data/')) {
            return 'catalog-data';
          }
        }
      }
    }
  },
  esbuild: {
    drop: ['console', 'debugger']
  }
});
