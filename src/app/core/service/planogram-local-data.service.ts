import { Injectable } from '@angular/core';
import { RACKS } from '@pages/planograms/config/racks-suppoerts';
import { RacksListResponse } from '@pages/planograms/model';
import { MockFamiliesAnchorSummaryResponse } from 'app/api/mocks/test/mock-families-anchor';
import {
  MockCentersResponse,
  MockComercialZonesResponse,
  MockCommunitiesResponse,
  MockLogisticsBlocksResponse,
  MockProvincesResponse
} from 'app/api/mocks/test/mock-geographies';
import {
  MockProductDetailResponse,
  mockProductDetails,
  MockProductImageBase64
} from 'app/api/mocks/test/mock-product-details';
import { STORE_CATALOG_FAMILIES, StoreCatalogFamily } from 'app/api/mocks/test/mock-store-catalog';
import { MocksTallasSummaryResponse } from 'app/api/mocks/test/mock-tallas';
import { MockTornillosFamiliasResponse } from 'app/api/mocks/test/mock-tornillos-familias';
import { GET_ESTRUCTURAS_SUMMARY_RESPONSE, GET_FAMILIAS_SUMMARY_RESPONSE } from 'app/api/mocks/test/mocks-familias';
import { MockPlanogramConversionTypesResponse, MocksPlanogramVersion } from 'app/api/mocks/test/mocks-planogramas';
import { PLANOGRAMA } from 'app/api/mocks/test/mocks-planogrma';
import {
  FamiliasAnclaSummaryBase,
  FamiliasAnclaSummaryResponse,
  FamiliasSummary,
  FamiliasSummaryResponse,
  GeographicalLimitsItem,
  PlanogramaResponse,
  PlanogramConversionType,
  PlanogramConversionTypeResponse,
  PlanogramVersionItem,
  ProductDetailResponse,
  ProductImg,
  ProductItemResponse,
  ProvinceItem,
  SaveFamilyAnchorRequest,
  SaveFamilyAnchorResponse,
  Structures,
  StructuresResponse,
  SuitsSummaryItem,
  SuitsSummaryResponse
} from 'app/api/models';
import { PLANOGRAM_DB_STORES, PlanogramDbStoreName, PlanogramIndexDbService } from './planogram-indexdb.service';

type StoreCategorySeed = {
  id: number;
  familyId: number;
  name: string;
  order: number;
  layout: number;
  published: boolean;
  isExtended: boolean;
};

type StoreCategoryProductSeed = {
  categoryId: number;
  payload: unknown;
};

export type StoreCategoryOption = {
  id: number;
  familyId: number;
  name: string;
};

export type StoreCategoryProduct = {
  id: number;
  displayName: string;
  shortName: string;
  status: string;
  unitPrice: number;
  thumbnail?: string | null;
};

@Injectable({
  providedIn: 'root'
})
export class PlanogramLocalDataService {
  private readonly storeCatalogFamilies = STORE_CATALOG_FAMILIES;

  constructor(private planogramIndexDbService: PlanogramIndexDbService) {}

  ensureLocalDataSeeded = async (): Promise<void> => {
    await Promise.all([
      this.seedStore(PLANOGRAM_DB_STORES.structures, GET_ESTRUCTURAS_SUMMARY_RESPONSE.datos.items, (item) =>
        String(item.codigoEstructura)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.families, GET_FAMILIAS_SUMMARY_RESPONSE.datos.items, (item) =>
        this.getFamilyStoreId(item)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.storeFamilies, this.storeCatalogFamilies, (item) => String(item.id)),
      this.seedStore(
        PLANOGRAM_DB_STORES.storeCategories,
        this.storeCatalogFamilies.flatMap((family) => this.buildStoreCategorySeed(family)),
        (item) => String(item.id)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.familyAnchors, MockFamiliesAnchorSummaryResponse.datos.items, (item) =>
        this.getFamilyAnchorStoreId(item)
      ),
      this.seedStore(
        PLANOGRAM_DB_STORES.planogramConversionTypes,
        MockPlanogramConversionTypesResponse.datos.items,
        (item) => String(item.codigo)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.racks, RACKS.datos.items, (item) => String(item.codigo)),
      this.seedStore(PLANOGRAM_DB_STORES.suits, MocksTallasSummaryResponse.datos.items, (item) => String(item.codigo)),
      this.seedStore(PLANOGRAM_DB_STORES.products, MockTornillosFamiliasResponse.datos.items, (item) =>
        String(item.codigo)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.productDetails, this.buildProductDetailSeed(), (item) => String(item.codigo)),
      this.seedStore(PLANOGRAM_DB_STORES.productImages, this.buildProductImageSeed(), (item) => String(item.codigo)),
      this.seedStore(PLANOGRAM_DB_STORES.communities, MockCommunitiesResponse.datos.items, (item) =>
        String(item.codigo)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.provinces, MockProvincesResponse.datos.items, (item) => String(item.codigo)),
      this.seedStore(PLANOGRAM_DB_STORES.logisticsBlocks, MockLogisticsBlocksResponse.datos.items, (item) =>
        String(item.codigo)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.comercialZones, MockComercialZonesResponse.datos.items, (item) =>
        String(item.codigo)
      ),
      this.seedStore(PLANOGRAM_DB_STORES.centers, MockCentersResponse.datos.items, (item) => String(item.codigo))
    ]);
  };

  getStructures = async (): Promise<StructuresResponse> => {
    const items = await this.getAllPayloads<Structures>(PLANOGRAM_DB_STORES.structures);
    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  getFamilies = async (
    codigosEstructura: number[],
    esTodo: boolean,
    esBorrada: boolean,
    esMMFF?: boolean
  ): Promise<FamiliasSummaryResponse> => {
    const legacyFamilies = (await this.getAllPayloads<FamiliasSummary>(PLANOGRAM_DB_STORES.families)).filter(
      (family) => {
        if (!esTodo && !codigosEstructura.includes(family.estructura.codigoEstructura)) {
          return false;
        }

        if (!esBorrada && family.esFamiliaBorrada) {
          return false;
        }

        if (esMMFF !== undefined && family.esFamiliaMMFF !== esMMFF) {
          return false;
        }

        return esTodo || codigosEstructura.includes(family.estructura.codigoEstructura);
      }
    );

    const items = this.mapLegacyFamiliesToCommercialFamilies(legacyFamilies, esBorrada, esMMFF);

    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  getFamiliesAnchor = async (codigoEstructura: number): Promise<FamiliasAnclaSummaryResponse> => {
    const items = (await this.getAllPayloads<FamiliasAnclaSummaryBase>(PLANOGRAM_DB_STORES.familyAnchors)).filter(
      (familyAnchor) => familyAnchor.codigoEstructura === codigoEstructura
    );

    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  saveFamilyAnchor = async (body: SaveFamilyAnchorRequest): Promise<SaveFamilyAnchorResponse> => {
    const anchorId = this.getFamilyAnchorStoreId({
      codigoFamilia: body.codigoFamilia || 0,
      versionFamilia: body.vesionFamilia || 0,
      codigoEstructura: body.codigoEstructura || 0
    });

    const existing = await this.planogramIndexDbService.getById(anchorId, PLANOGRAM_DB_STORES.familyAnchors);
    const payload: FamiliasAnclaSummaryBase = {
      clave: (existing?.payload?.clave as number) || body.codigoFamilia || Date.now(),
      codigoFamilia: body.codigoFamilia || 0,
      versionFamilia: body.vesionFamilia || 0,
      descripcionFamilia: (existing?.payload?.descripcionFamilia as string) || '',
      codigoEstructura: body.codigoEstructura || 0,
      esFamiliaMMFF: body.esFamiliaMMFF,
      fechaDesde: body.fechaDesde,
      fechaHasta: body.fechaHasta
    };

    if (existing) {
      await this.planogramIndexDbService.update(payload, anchorId, PLANOGRAM_DB_STORES.familyAnchors);
    } else {
      await this.planogramIndexDbService.create(payload, anchorId, PLANOGRAM_DB_STORES.familyAnchors);
    }

    return {
      datos: {
        item: {
          codigoFamilia: payload.codigoFamilia,
          vesionFamilia: payload.versionFamilia,
          codigoEstructura: payload.codigoEstructura,
          esFamiliaMMFF: payload.esFamiliaMMFF,
          fechaDesde: payload.fechaDesde,
          fechaHasta: payload.fechaHasta
        }
      }
    };
  };

  getPlanogramConversionTypes = async (): Promise<PlanogramConversionTypeResponse> => {
    const items = await this.getAllPayloads<PlanogramConversionType>(PLANOGRAM_DB_STORES.planogramConversionTypes);
    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  getRacksSummary = async (): Promise<RacksListResponse> => {
    const items = await this.getAllPayloads<RacksListResponse['datos']['items'][number]>(PLANOGRAM_DB_STORES.racks);
    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  getSuitsSummary = async (): Promise<SuitsSummaryResponse> => {
    const items = await this.getAllPayloads<SuitsSummaryItem>(PLANOGRAM_DB_STORES.suits);
    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  getSuitPlanogramById = async (id: number): Promise<PlanogramaResponse> => {
    const suit = await this.getByIdPayload<SuitsSummaryItem>(String(id), PLANOGRAM_DB_STORES.suits);
    const rackTypes = await this.getAllPayloads<typeof RACKS.datos.items[number]>(PLANOGRAM_DB_STORES.racks);
    const fullModuleType = rackTypes.find((rackType) => rackType.numeroEspacio === 1) || RACKS.datos.items[4];
    const halfModuleType = rackTypes.find((rackType) => rackType.numeroEspacio === 0.5) || RACKS.datos.items[3];
    const familias = GET_FAMILIAS_SUMMARY_RESPONSE.datos.items.slice(0, 1);

    if (!suit) {
      return PLANOGRAMA;
    }

    const modulos = this.buildSuitModules(suit.numeroModulos, fullModuleType, halfModuleType);

    return {
      datos: {
        ...PLANOGRAMA.datos,
        codigo: suit.codigo,
        version: 1,
        descripcion: suit.descripcion,
        esOchoAsterisco: suit.esOchoAsterisco,
        numeroModulos: suit.numeroModulos,
        geografia: suit.geografia,
        familias,
        modulos
      }
    };
  };

  getProducts = async (): Promise<{ datos: { totalItemsCount: number; items: ProductItemResponse[] } }> => {
    const items = await this.getAllPayloads<ProductItemResponse>(PLANOGRAM_DB_STORES.products);
    return {
      datos: {
        totalItemsCount: items.length,
        items
      }
    };
  };

  getProductDetail = async (codigo: number): Promise<ProductDetailResponse> => {
    const detail = await this.getByIdPayload<ProductDetailResponse['datos']>(
      String(codigo),
      PLANOGRAM_DB_STORES.productDetails
    );

    return {
      datos: detail || {
        ...MockProductDetailResponse.datos,
        codigo
      }
    };
  };

  getProductImage = async (codigo: number): Promise<ProductImg> => {
    const image = await this.getByIdPayload<ProductImg>(String(codigo), PLANOGRAM_DB_STORES.productImages);
    return (
      image || {
        file: MockProductImageBase64.datos,
        fileName: `${codigo}.png`,
        mimeType: 'image/png'
      }
    );
  };

  getCommunities = (): Promise<GeographicalLimitsItem[]> => this.getAllPayloads(PLANOGRAM_DB_STORES.communities);

  getProvinces = (): Promise<ProvinceItem[]> => this.getAllPayloads(PLANOGRAM_DB_STORES.provinces);

  getLogisticsBlocks = (): Promise<GeographicalLimitsItem[]> =>
    this.getAllPayloads(PLANOGRAM_DB_STORES.logisticsBlocks);

  getComercialZones = (): Promise<GeographicalLimitsItem[]> => this.getAllPayloads(PLANOGRAM_DB_STORES.comercialZones);

  getCenters = (): Promise<GeographicalLimitsItem[]> => this.getAllPayloads(PLANOGRAM_DB_STORES.centers);

  getDefaultPlanogramVersions = (): PlanogramVersionItem[] =>
    MocksPlanogramVersion.datos.items.map((item) => ({
      ...item
    }));

  normalizePlanogramFamilies = (families: FamiliasSummary[]): FamiliasSummary[] => {
    if (!families?.length) {
      return [];
    }

    const normalizedFamilies = families.map((family) => this.mapLegacyFamilyToCommercialFamily(family) || family);
    return normalizedFamilies.filter(
      (family, index, collection) =>
        collection.findIndex(
          (candidate) =>
            candidate.codigoFamilia === family.codigoFamilia &&
            candidate.versionFamilia === family.versionFamilia &&
            candidate.estructura.codigoEstructura === family.estructura.codigoEstructura
        ) === index
    );
  };

  getStoreCategoriesByFamily = async (familyId: number): Promise<StoreCategoryOption[]> => {
    const family = this.storeCatalogFamilies.find((catalogFamily) => catalogFamily.id === familyId);

    if (!family) {
      return [];
    }

    return family.categories.map((category) => ({
      id: category.id,
      familyId,
      name: category.name
    }));
  };

  getStoreProductsByCategory = async (categoryId: number): Promise<StoreCategoryProduct[]> => {
    const payload = await this.getStoreCategoryProducts(categoryId);
    const rawProducts = this.extractStoreProducts(payload);

    return rawProducts.map((product) => {
      const numericId = Number(product.id);
      const fallbackName = String(product.display_name || product.slug || `Producto ${numericId}`);

      return {
        id: Number.isFinite(numericId) ? numericId : 0,
        displayName: fallbackName,
        shortName: fallbackName,
        status: product.published === false ? 'S' : 'A',
        unitPrice:
          Number(product?.price_instructions?.unit_price) || Number(product?.price_instructions?.reference_price) || 0,
        thumbnail: product.thumbnail || null
      };
    });
  };

  getStoreCategoryProducts = async (categoryId: number): Promise<unknown | null> => {
    const entity = await this.planogramIndexDbService.getById(
      String(categoryId),
      PLANOGRAM_DB_STORES.storeCategoryProducts
    );

    if (entity?.payload) {
      const seededPayload = entity.payload as StoreCategoryProductSeed | unknown;
      if (typeof seededPayload === 'object' && seededPayload !== null && 'payload' in seededPayload) {
        return (seededPayload as StoreCategoryProductSeed).payload;
      }

      return entity.payload;
    }

    try {
      const response = await fetch(`/api-store-base-path/api/categories/${categoryId}/?lang=es&wh=mad1`);

      if (!response.ok) {
        return null;
      }

      const payload = (await response.json()) as unknown;
      await this.planogramIndexDbService.create(payload, String(categoryId), PLANOGRAM_DB_STORES.storeCategoryProducts);
      return payload;
    } catch {
      return null;
    }
  };

  private extractStoreProducts(payload: unknown): Array<{
    id: string | number;
    display_name: string;
    slug?: string;
    published?: boolean;
    thumbnail?: string | null;
    price_instructions?: { unit_price?: string; reference_price?: string };
  }> {
    if (!payload || typeof payload !== 'object') {
      return [];
    }

    const payloadTyped = payload as {
      products?: Array<{
        id: string | number;
        display_name: string;
        slug?: string;
        published?: boolean;
        thumbnail?: string | null;
        price_instructions?: { unit_price?: string; reference_price?: string };
      }>;
      categories?: Array<{
        products?: Array<{
          id: string | number;
          display_name: string;
          slug?: string;
          published?: boolean;
          thumbnail?: string | null;
          price_instructions?: { unit_price?: string; reference_price?: string };
        }>;
      }>;
    };

    if (Array.isArray(payloadTyped.products) && payloadTyped.products.length) {
      return payloadTyped.products;
    }

    if (Array.isArray(payloadTyped.categories)) {
      return payloadTyped.categories.flatMap((category) => category.products || []);
    }

    return [];
  }

  private async seedStore<T>(storeName: PlanogramDbStoreName, items: T[], getId: (item: T) => string): Promise<void> {
    const existing = await this.planogramIndexDbService.getAll(storeName);

    if (existing.length) {
      return;
    }

    await Promise.all(
      items.map((item) => this.planogramIndexDbService.create(item, getId(item), storeName).then(() => undefined))
    );
  }

  private async getAllPayloads<T>(storeName: PlanogramDbStoreName): Promise<T[]> {
    const entities = await this.planogramIndexDbService.getAll(storeName);
    return entities.map((entity) => entity.payload as T);
  }

  private async getByIdPayload<T>(id: string, storeName: PlanogramDbStoreName): Promise<T | null> {
    const entity = await this.planogramIndexDbService.getById(id, storeName);
    return (entity?.payload as T) || null;
  }

  private mapLegacyFamiliesToCommercialFamilies(
    legacyFamilies: FamiliasSummary[],
    esBorrada: boolean,
    esMMFF?: boolean
  ): FamiliasSummary[] {
    const commercialFamilies = legacyFamilies
      .map((family) => this.mapLegacyFamilyToCommercialFamily(family))
      .filter((family): family is FamiliasSummary => Boolean(family));

    const uniqueFamilies = commercialFamilies.filter(
      (family, index, collection) =>
        collection.findIndex(
          (candidate) =>
            candidate.codigoFamilia === family.codigoFamilia &&
            candidate.versionFamilia === family.versionFamilia &&
            candidate.estructura.codigoEstructura === family.estructura.codigoEstructura
        ) === index
    );

    const filteredFamilies = uniqueFamilies.filter((family) => {
      if (!esBorrada && family.esFamiliaBorrada) {
        return false;
      }

      if (esMMFF !== undefined && family.esFamiliaMMFF !== esMMFF) {
        return false;
      }

      return true;
    });

    return filteredFamilies.length ? filteredFamilies : legacyFamilies;
  }

  private mapLegacyFamilyToCommercialFamily(family: FamiliasSummary): FamiliasSummary | null {
    const commercialFamily = this.findCommercialFamilyForDescription(
      family.descripcionFamiliaOriginal || family.descripcionFamilia
    );

    if (!commercialFamily) {
      return null;
    }

    return {
      ...family,
      clave: this.getCommercialFamilyKey(commercialFamily.id, family.estructura.codigoEstructura),
      codigoFamilia: commercialFamily.id,
      versionFamilia: 1,
      descripcionFamilia: commercialFamily.name,
      descripcionFamiliaOriginal: commercialFamily.name,
      codigoImagenFamilia: commercialFamily.id
    };
  }

  private findCommercialFamilyForDescription(description: string): StoreCatalogFamily | null {
    const normalizedDescription = this.normalizeCatalogText(this.stripPlanogramFamilyPrefixes(description));
    let bestMatch: { family: StoreCatalogFamily; score: number } | undefined;

    this.storeCatalogFamilies.forEach((family) => {
      const names = [family.name, ...family.categories.map((category) => category.name)];
      const score = Math.max(...names.map((name) => this.scoreCatalogMatch(normalizedDescription, name)));

      if (!bestMatch || score > bestMatch.score) {
        bestMatch = { family, score };
      }
    });

    return bestMatch?.score && bestMatch.score > 0 ? bestMatch.family : null;
  }

  private scoreCatalogMatch(normalizedDescription: string, candidate: string): number {
    const normalizedCandidate = this.normalizeCatalogText(candidate);
    const descriptionTokens = this.tokenizeCatalogText(normalizedDescription);
    const candidateTokens = this.tokenizeCatalogText(normalizedCandidate);
    const overlappingTokens = candidateTokens.filter((token) => descriptionTokens.includes(token)).length;

    if (normalizedDescription.includes(normalizedCandidate) || normalizedCandidate.includes(normalizedDescription)) {
      return overlappingTokens + 2;
    }

    return overlappingTokens;
  }

  private stripPlanogramFamilyPrefixes(description: string): string {
    return description
      .replace(/\b(isla|mesa|mostrador|mueble|mural|armario|armário|arca|expositora?|central)\b/gi, ' ')
      .replace(/\bp\.?\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private normalizeCatalogText(value: string): string {
    return value
      .toLocaleLowerCase('es')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private tokenizeCatalogText(value: string): string[] {
    return this.normalizeCatalogText(value)
      .split(' ')
      .map((token) => (token.length > 4 && token.endsWith('s') ? token.slice(0, -1) : token))
      .filter((token) => token.length > 2 && !['para', 'con', 'sin', 'del', 'las', 'los'].includes(token));
  }

  private getCommercialFamilyKey(familyId: number, estructuraId: number): number {
    return Number(`${estructuraId}${String(familyId).padStart(3, '0')}`);
  }

  private getFamilyStoreId(family: {
    codigoFamilia: number;
    versionFamilia: number;
    estructura: { codigoEstructura: number };
  }) {
    return `${family.codigoFamilia}-${family.versionFamilia}-${family.estructura.codigoEstructura}`;
  }

  private getFamilyAnchorStoreId(familyAnchor: {
    codigoFamilia: number;
    codigoEstructura: number;
    versionFamilia?: number;
  }) {
    return `${familyAnchor.codigoFamilia}-${familyAnchor.codigoEstructura}-${familyAnchor.versionFamilia || 0}`;
  }

  private buildStoreCategorySeed(family: StoreCatalogFamily): StoreCategorySeed[] {
    return family.categories.map((category) => ({
      id: category.id,
      familyId: family.id,
      name: category.name,
      order: category.order,
      layout: category.layout,
      published: category.published,
      isExtended: category.isExtended
    }));
  }

  private buildSuitModules(
    numeroModulos: number,
    fullModuleType: typeof RACKS.datos.items[number],
    halfModuleType: typeof RACKS.datos.items[number]
  ): PlanogramaResponse['datos']['modulos'] {
    const modulos: PlanogramaResponse['datos']['modulos'] = [];
    let remainingModules = numeroModulos;

    while (remainingModules >= 1) {
      modulos.push(this.createSuitModule(modulos.length + 1, fullModuleType));
      remainingModules -= 1;
    }

    if (remainingModules >= 0.5) {
      modulos.push(this.createSuitModule(modulos.length + 1, halfModuleType));
    }

    return modulos;
  }

  private createSuitModule(numeroOrden: number, rackType: typeof RACKS.datos.items[number]) {
    return {
      codigo: 0,
      numeroOrden,
      comentarios: null,
      comentariosBase: null,
      tipo: {
        codigo: rackType.codigo,
        descripcion: rackType.descripcionLarga,
        esEntero: rackType.esEntero,
        esPaletizado: rackType.esPaletizado,
        numeroEspacio: rackType.numeroEspacio,
        descripcionCorta: rackType.descripcionCorta,
        descripcionLarga: rackType.descripcionLarga,
        base: null,
        bases: rackType.bases
      },
      configuracion: {
        codigo: rackType.codigo,
        descripcion: rackType.descripcionLarga
      },
      agujeros: []
    };
  }

  private buildProductDetailSeed(): ProductDetailResponse['datos'][] {
    const seededDetails = Object.values(mockProductDetails).map((detail) => detail.datos);
    const seededCodes = new Set(seededDetails.map((detail) => detail.codigo));

    return [
      ...seededDetails,
      ...MockTornillosFamiliasResponse.datos.items
        .filter((product) => !seededCodes.has(product.codigo))
        .map((product) => ({
          ...MockProductDetailResponse.datos,
          codigo: product.codigo
        }))
    ];
  }

  private buildProductImageSeed(): Array<{ codigo: number; file: string; fileName: string; mimeType: string }> {
    return MockTornillosFamiliasResponse.datos.items.map((product) => ({
      codigo: product.codigo,
      file: MockProductImageBase64.datos,
      fileName: `${product.codigo}.png`,
      mimeType: 'image/png'
    }));
  }
}
