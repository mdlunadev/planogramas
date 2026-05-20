import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const STORE_CATEGORIES_URL = 'https://tienda.mercadona.es/api/categories/?lang=es&wh=mad1';
const outputPath = resolve(process.cwd(), 'src/app/api/mocks/test/mock-store-catalog.ts');

const response = await fetch(STORE_CATEGORIES_URL);
if (!response.ok) {
  throw new Error(`Failed to fetch store catalog: ${response.status} ${response.statusText}`);
}

const payload = await response.json();
const roots = payload.results.map((family) => ({
  id: family.id,
  name: family.name.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim(),
  order: family.order,
  isExtended: family.is_extended,
  categories: family.categories.map((category) => ({
    id: category.id,
    name: category.name.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim(),
    order: category.order,
    layout: category.layout,
    published: category.published,
    isExtended: category.is_extended
  }))
}));

const fileContents = `export interface StoreCatalogCategory {\n  id: number;\n  name: string;\n  order: number;\n  layout: number;\n  published: boolean;\n  isExtended: boolean;\n}\n\nexport interface StoreCatalogFamily {\n  id: number;\n  name: string;\n  order: number;\n  isExtended: boolean;\n  categories: StoreCatalogCategory[];\n}\n\nexport const STORE_CATALOG_FAMILIES: StoreCatalogFamily[] = ${JSON.stringify(
  roots,
  null,
  2
)};\n`;

await writeFile(outputPath, fileContents, 'utf8');
console.log(`Generated ${outputPath} with ${roots.length} families.`);
