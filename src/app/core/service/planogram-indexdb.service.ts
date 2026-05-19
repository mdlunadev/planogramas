import { Injectable } from '@angular/core';

export type PlanogramDbEntity = {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any;
};

declare const crypto: Crypto | undefined;

export const PLANOGRAM_DB_STORES = {
  planograms: 'planograms',
  structures: 'structures',
  families: 'families',
  storeFamilies: 'store-families',
  storeCategories: 'store-categories',
  storeCategoryProducts: 'store-category-products',
  familyAnchors: 'family-anchors',
  planogramConversionTypes: 'planogram-conversion-types',
  racks: 'racks',
  suits: 'suits',
  products: 'products',
  productDetails: 'product-details',
  productImages: 'product-images',
  communities: 'communities',
  provinces: 'provinces',
  logisticsBlocks: 'logistics-blocks',
  comercialZones: 'comercial-zones',
  centers: 'centers'
} as const;

export type PlanogramDbStoreName = typeof PLANOGRAM_DB_STORES[keyof typeof PLANOGRAM_DB_STORES];

@Injectable({
  providedIn: 'root'
})
export class PlanogramIndexDbService {
  private readonly dbName = 'cetp-planograms';
  private readonly storeName = PLANOGRAM_DB_STORES.planograms;
  private readonly dbVersion = 3;
  private readonly storeNames: PlanogramDbStoreName[] = Object.values(PLANOGRAM_DB_STORES);

  private openDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onupgradeneeded = () => {
        const db = request.result;
        this.storeNames.forEach((storeName) => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: 'id' });
          }
        });
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  private async tx<R>(
    mode: IDBTransactionMode,
    fn: (store: IDBObjectStore) => IDBRequest<R>,
    storeName: PlanogramDbStoreName = this.storeName
  ): Promise<R> {
    const db = await this.openDb();
    return new Promise<R>((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      const req = fn(store);
      req.onsuccess = () => resolve(req.result as R);
      req.onerror = () => reject(req.error);
      tx.onabort = () => reject(tx.error);
      tx.oncomplete = () => db.close();
    });
  }

  // GET
  getById(id: string, storeName: PlanogramDbStoreName = this.storeName): Promise<PlanogramDbEntity | undefined> {
    return this.tx('readonly', (store) => store.get(id), storeName);
  }

  getAll(storeName: PlanogramDbStoreName = this.storeName): Promise<PlanogramDbEntity[]> {
    return this.tx('readonly', (store) => store.getAll(), storeName);
  }

  // POST (create)
  create(payload: unknown, id?: string, storeName: PlanogramDbStoreName = this.storeName): Promise<PlanogramDbEntity> {
    const now = new Date().toISOString();
    const newId = id ?? this.generateUuid();
    const entity: PlanogramDbEntity = {
      id: newId,
      createdAt: now,
      updatedAt: now,
      payload
    };

    return this.tx('readwrite', (store) => store.add(entity), storeName).then(() => entity);
  }

  // PUT (replace full)
  update(payload: unknown, id: string, storeName: PlanogramDbStoreName = this.storeName): Promise<PlanogramDbEntity> {
    const now = new Date().toISOString();
    const entity: PlanogramDbEntity = {
      id,
      createdAt: undefined,
      updatedAt: now,
      payload
    };

    return this.tx('readwrite', (store) => store.put(entity), storeName).then(() => entity);
  }

  // PATCH (partial merge on payload)
  patch(
    payloadPatch: Record<string, unknown>,
    id: string,
    storeName: PlanogramDbStoreName = this.storeName
  ): Promise<PlanogramDbEntity> {
    const now = new Date().toISOString();
    return this.getById(id, storeName).then((existing) => {
      const entity: PlanogramDbEntity = {
        id,
        createdAt: existing?.createdAt,
        updatedAt: now,
        payload: {
          ...(existing?.payload ?? {}),
          ...payloadPatch
        }
      };
      return this.tx('readwrite', (store) => store.put(entity), storeName).then(() => entity);
    });
  }

  // DELETE
  delete(id: string, storeName: PlanogramDbStoreName = this.storeName): Promise<boolean> {
    return this.tx('readwrite', (store) => store.delete(id), storeName).then(() => true);
  }

  private generateUuid(): string {
    // Prefer Web Crypto when available
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (crypto as any).randomUUID();
    }

    // Fallback UUID v4
    const bytes = new Uint8Array(16);
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(bytes);
    }
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const toHex = (n: number) => n.toString(16).padStart(2, '0');
    const b = Array.from(bytes).map(toHex).join('');
    return `${b.slice(0, 8)}-${b.slice(8, 12)}-${b.slice(12, 16)}-${b.slice(16, 20)}-${b.slice(20)}`;
  }
}
