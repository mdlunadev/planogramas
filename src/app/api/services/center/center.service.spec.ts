import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '@environment';
import { CenterRequestParams, CenterSummaryResponse } from 'app/api/models/center.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { CenterService } from './center.service';

describe('CenterService', () => {
  let service: CenterService;
  let httpMock: HttpTestingController;
  let injector: TestBed;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CenterService],
    });
    service = TestBed.inject(CenterService);
    httpMock = TestBed.inject(HttpTestingController)
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('call getCenterInfo', () => {

    const datos: CenterSummaryResponse = {
      datos: {
        totalItemsCount: 1,
        items: [{
          codigo: 1,
          direccion: 'string',
          estructura: {
            codigo: 1,
            nombre: 'string'
          },
          fechaApertura: 12312321312,
          nombre: 'string',
          poblacion: 'string'
        }]
      }
    };

    const centerParams: CenterRequestParams = {
      locale: 'es',
      codigos: [12, 34, 46],
      codigoPais: 34
    };

    service.getCenterInfo(centerParams).subscribe((res) => {
      expect(res).toEqual(datos);
      console.log('res: ', res)
    });

    console.log(`${environment.apiBasePath}${ENDPOINT.centerInfo}`);
    

    const req = httpMock.expectOne(req => req.url === `${environment.apiBasePath}${ENDPOINT.centerInfo}`);
    req.flush(datos);

  });
});



/**
 * getCenterInfo(centerParams: CenterRequestParams): Observable<CenterSummaryResponse> {
    const url = `${environment.apiBasePath}${ENDPOINT.centerInfo}`;
    return this.httpClient.post<CenterSummaryResponse>(url, centerParams);
  }
 * 
 */