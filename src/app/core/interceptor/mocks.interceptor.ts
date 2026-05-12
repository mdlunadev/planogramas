import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable, isDevMode } from '@angular/core';
import { MLoggerService } from '@mercadona/core/logger';
import { RACKS } from '@pages/planograms/config/racks-suppoerts';
import { MocksTallasSummaryResponse } from 'app/api/mocks/test/mock-tallas';
import { MockTornillosFamiliasResponse } from 'app/api/mocks/test/mock-tornillos-familias';
import {
  GET_ESTRUCTURAS_SUMMARY_RESPONSE,
  GET_FAMILIAS_SUMMARY_RESPONSE,
  GET_IMG_TORNILLO
} from 'app/api/mocks/test/mocks-familias';
import {
  MockPlanogramConversionTypesResponse,
  MocksPlanogramas,
  MocksPlanogramVersion
} from 'app/api/mocks/test/mocks-planagramas';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LoadingService } from '../service/loading/loading.service';

const endpoints: { url: string; method: string; response?: unknown }[] = [
  { url: ENDPOINT.planogramsSummary, method: 'POST', response: MocksPlanogramas },
  { url: ENDPOINT.planogramsVersions, method: 'GET', response: MocksPlanogramVersion },
  { url: ENDPOINT.sizeSummary, method: 'GET', response: MocksTallasSummaryResponse },
  { url: ENDPOINT.planogramRackTypes, method: 'GET', response: MockPlanogramConversionTypesResponse },
  { url: ENDPOINT.planogramRackSummary, method: 'POST', response: RACKS },
  { url: ENDPOINT.structures, method: 'GET', response: GET_ESTRUCTURAS_SUMMARY_RESPONSE },
  { url: ENDPOINT.familiesSummary, method: 'POST', response: GET_FAMILIAS_SUMMARY_RESPONSE },
  { url: ENDPOINT.productImages, method: 'GET', response: GET_IMG_TORNILLO },
  {
    url: ENDPOINT.consultCommunities,
    method: 'POST',
    response: {
      datos: {
        items: [
          { codigo: 1, nombre: 'Andalucía', nombreCorto: 'Andalucía' },
          { codigo: 13, nombre: 'Comunidad de Madrid', nombreCorto: 'Comunidad de Madrid' }
        ]
      }
    }
  },
  { url: ENDPOINT.products, method: 'POST', response: MockTornillosFamiliasResponse }
];

@Injectable()
export class MocksInterceptor implements HttpInterceptor {
  constructor(private loadingService: LoadingService, private mLoggerService: MLoggerService) {}
  // eslint-disable-next-line complexity
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // Evitamos que se ejecute por error en entornos distintos a desarrollo
    if (isDevMode()) {
      for (const endpoint of endpoints) {
        if (this.checkIntercept(request, endpoint)) {
          // this.emulateLoadingMock();
          const response = this.getResponse(endpoint, request);
          this.mLoggerService.debug(request.url, request.body);
          this.mLoggerService.debug('response', response);
          return of(new HttpResponse({ status: 200, body: response as unknown })).pipe(delay(300));
        }
      }
    }
    return next.handle(request);
  }

  checkIntercept = (request: HttpRequest<unknown>, endpoint: { url: string; method: string; response?: unknown }) =>
    request.url.includes(endpoint.url) && request.method === endpoint.method;

  getResponse = (
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    endpoint: { url: string; method: string; response?: unknown },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    request: HttpRequest<unknown>
  ) => {
    let response: unknown = {};
    switch (endpoint.url) {
      case 'url':
        response = {}; //mocks.functionFoo(request.body);
        break;
      default:
        response = endpoint.response;
        break;
    }
    return response;
  };
  emulateLoadingMock() {
    this.loadingService.show();
    setTimeout(() => {
      this.loadingService.hide();
    }, 0);
  }
}
