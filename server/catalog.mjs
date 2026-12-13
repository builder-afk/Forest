import fs from 'node:fs/promises';

const FILE = new URL('./catalog.generated.mjs', import.meta.url);

/** The products and rules packed by scripts/build-catalog.mjs, reloaded when they change. */
export async function loadCatalog() {
  const { mtimeMs } = await fs.stat(FILE);
  return import(`${FILE.href}?v=${mtimeMs}`);
}
