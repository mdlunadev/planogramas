import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable, isDevMode } from '@angular/core';
import { MLoggerService } from '@mercadona/core/logger';
import { RACKS } from '@pages/planograms/config/racks-suppoerts';
import {
  MockFamiliesAnchorSummaryResponse,
  MockSaveFamilyAnchorResponse,
  generateSaveFamilyAnchorResponse
} from 'app/api/mocks/test/mock-families-anchor';
import {
  MockCentersResponse,
  MockComercialZonesResponse,
  MockCommunitiesResponse,
  MockLogisticsBlocksResponse,
  MockProvincesResponse
} from 'app/api/mocks/test/mock-geographies';
import {
  MockDeletePlanogramResponse,
  MockPublishPlanogramResponse,
  MockRefreshPlanogramResponse,
  MockRestorePlanogramResponse,
  MockSavePlanogramResponse,
  MockUnpublishPlanogramResponse,
  generateGenericPlanogramResponse,
  generateSavePlanogramResponse
} from 'app/api/mocks/test/mock-planogram-operations';
import {
  MockProductDetailResponse,
  MockProductImageIdResponse,
  mockProductDetails
} from 'app/api/mocks/test/mock-product-details';
import { MocksTallasSummaryResponse } from 'app/api/mocks/test/mock-tallas';
import { MockTornillosFamiliasResponse } from 'app/api/mocks/test/mock-tornillos-familias';
import {
  GET_ESTRUCTURAS_SUMMARY_RESPONSE,
  GET_FAMILIAS_SUMMARY_RESPONSE,
  GET_IMG_TORNILLO
} from 'app/api/mocks/test/mocks-familias';
import {
  MockPlanogramConversionTypesResponse,
  MocksPlanogramVersion,
  MocksPlanogramas
} from 'app/api/mocks/test/mocks-planagramas';
import { PLANOGRAMA } from 'app/api/mocks/test/mocks-planogrma';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LoadingService } from '../service/loading/loading.service';

const endpoints: { url: string; method: string; response?: unknown; isDynamic?: boolean }[] = [
  // Planogramas - Listado y consulta
  { url: ENDPOINT.planogramsSummary, method: 'POST', response: MocksPlanogramas },
  { url: ENDPOINT.planogramsVersions, method: 'GET', response: MocksPlanogramVersion },
  { url: ENDPOINT.planogram + '/', method: 'GET', response: PLANOGRAMA },

  // Planogramas - Operaciones
  { url: ENDPOINT.planogramSave, method: 'POST', response: MockSavePlanogramResponse, isDynamic: true },
  { url: ENDPOINT.planogramPublish, method: 'POST', response: MockPublishPlanogramResponse, isDynamic: true },
  { url: ENDPOINT.planogramUnpublish, method: 'PUT', response: MockUnpublishPlanogramResponse, isDynamic: true },
  { url: ENDPOINT.planogramRestore, method: 'PUT', response: MockRestorePlanogramResponse, isDynamic: true },
  { url: ENDPOINT.planogram + '/', method: 'DELETE', response: MockDeletePlanogramResponse, isDynamic: true },
  { url: ENDPOINT.planogramRefresh, method: 'PUT', response: MockRefreshPlanogramResponse, isDynamic: true },

  // Tallas y Tipos
  { url: ENDPOINT.sizeSummary, method: 'GET', response: MocksTallasSummaryResponse },
  { url: ENDPOINT.planogramRackTypes, method: 'GET', response: MockPlanogramConversionTypesResponse },
  { url: ENDPOINT.planogramRackSummary, method: 'POST', response: RACKS },

  // Estructuras
  { url: ENDPOINT.structures, method: 'GET', response: GET_ESTRUCTURAS_SUMMARY_RESPONSE },

  // Familias
  { url: ENDPOINT.familiesSummary, method: 'POST', response: GET_FAMILIAS_SUMMARY_RESPONSE },
  { url: ENDPOINT.familiesAnchorSummary, method: 'GET', response: MockFamiliesAnchorSummaryResponse },
  { url: ENDPOINT.saveFamilyAnchor, method: 'POST', response: MockSaveFamilyAnchorResponse, isDynamic: true },

  // Productos (Tornillos)
  { url: ENDPOINT.products, method: 'POST', response: MockTornillosFamiliasResponse },
  { url: ENDPOINT.productsByIds, method: 'POST', response: MockTornillosFamiliasResponse },
  { url: ENDPOINT.productDetail, method: 'POST', response: MockProductDetailResponse, isDynamic: true },
  { url: ENDPOINT.productImages, method: 'GET', response: GET_IMG_TORNILLO },
  { url: ENDPOINT.productImagesUcml, method: 'GET', response: MockProductImageIdResponse },

  // Geografías
  { url: ENDPOINT.consultCommunities, method: 'POST', response: MockCommunitiesResponse },
  { url: ENDPOINT.consultProvinces, method: 'POST', response: MockProvincesResponse },
  { url: ENDPOINT.consultLogisticsBlocks, method: 'POST', response: MockLogisticsBlocksResponse },
  { url: ENDPOINT.consultComercialZones, method: 'POST', response: MockComercialZonesResponse },
  { url: ENDPOINT.consultCenters, method: 'POST', response: MockCentersResponse }
];

@Injectable()
export class MocksInterceptor implements HttpInterceptor {
  constructor(private loadingService: LoadingService, private mLoggerService: MLoggerService) {}
  // eslint-disable-next-line complexity
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const devMode = isDevMode();
    console.log('[MOCKS] Interceptor called - isDevMode:', devMode, 'URL:', request.url, 'Method:', request.method);

    // Evitamos que se ejecute por error en entornos distintos a desarrollo
    if (devMode) {
      for (const endpoint of endpoints) {
        if (this.checkIntercept(request, endpoint)) {
          // this.emulateLoadingMock();
          const response = this.getResponse(endpoint, request);
          console.log(`[MOCK INTERCEPTED] ${request.method} ${request.url}`, { endpoint: endpoint.url, response });
          this.mLoggerService.debug(`[MOCK INTERCEPTED] ${request.method} ${request.url}`, {
            endpoint: endpoint.url,
            response
          });
          return of(new HttpResponse({ status: 200, body: response as unknown })).pipe(delay(300));
        }
      }
      console.log('[MOCKS] No matching endpoint found for:', request.url);
    } else {
      console.warn('[MOCKS] Not running in development mode - mocks disabled');
      this.mLoggerService.warn('[MOCKS] Not running in development mode - mocks disabled');
    }
    return next.handle(request);
  }

  checkIntercept = (
    request: HttpRequest<unknown>,
    endpoint: { url: string; method: string; response?: unknown; isDynamic?: boolean }
  ) => {
    const matchesUrl = request.url.includes(endpoint.url);
    const matchesMethod = request.method === endpoint.method;
    return matchesUrl && matchesMethod;
  };

  getResponse = (
    endpoint: { url: string; method: string; response?: unknown; isDynamic?: boolean },
    request: HttpRequest<unknown>
  ) => {
    let response: unknown = {};

    // Si el endpoint es dinámico, generamos la respuesta basada en el request
    if (endpoint.isDynamic) {
      response = this.getDynamicResponse(endpoint.url, request);
    } else {
      // Para endpoints estáticos, devolvemos la respuesta directamente
      response = endpoint.response;
    }

    this.mLoggerService.debug(`[MOCK] ${request.method} ${request.url}`, response);
    return response;
  };

  // eslint-disable-next-line complexity
  private getDynamicResponse(url: string, request: HttpRequest<unknown>): unknown {
    switch (url) {
      case ENDPOINT.planogramSave:
        return generateSavePlanogramResponse(request.body);

      case ENDPOINT.planogramPublish:
      case ENDPOINT.planogramUnpublish:
      case ENDPOINT.planogramRestore: {
        const urlParts = request.url.split('/');
        const planogramId = parseInt(urlParts[urlParts.length - 1], 10);
        return generateGenericPlanogramResponse(planogramId);
      }

      case ENDPOINT.planogram + '/': {
        if (request.method === 'DELETE') {
          const deleteUrlParts = request.url.split('/');
          const deletePlanogramId = parseInt(deleteUrlParts[deleteUrlParts.length - 1], 10);
          return generateGenericPlanogramResponse(deletePlanogramId);
        }
        return {};
      }

      case ENDPOINT.planogramRefresh:
        return generateSavePlanogramResponse(request.body);

      case ENDPOINT.saveFamilyAnchor:
        return generateSaveFamilyAnchorResponse(request.body);

      case ENDPOINT.productDetail: {
        const requestBody = request.body as { codigo?: number };
        const productCode = requestBody?.codigo;
        if (productCode && mockProductDetails[productCode]) {
          return mockProductDetails[productCode];
        }
        return MockProductDetailResponse;
      }

      default:
        return {};
    }
  }

  emulateLoadingMock() {
    this.loadingService.show();
    setTimeout(() => {
      this.loadingService.hide();
    }, 0);
  }
}
