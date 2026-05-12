import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { getTestBed, TestBed } from '@angular/core/testing';
import { environment } from '@environment';
import { CHECK_FAMILIES_ANCHOR_RESPONSE, GET_FAMILIES_ANCHOR_SUMMARY_RESPONSE } from 'app/api/mocks/test/mocks-familias';
import { FamiliesCheckAnchorRequest, SaveFamilyAnchorRequest } from 'app/api/models/familias.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { FamiliesApiService } from './families-api.service';



describe('FamiliesApiService', () => {
  let service: FamiliesApiService;
  let httpMock: HttpTestingController;
  let injector: TestBed;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [FamiliesApiService],
    });
    injector = getTestBed();
    service = TestBed.inject(FamiliesApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return correct value on getFamiliasSummary', () => {
    const codigoEstructura = [2]
    const esTodo : boolean = true;
    const esBorrada: boolean = false;
    service.getFamiliesSummary(codigoEstructura, esTodo, esBorrada).subscribe((sessionResponse) => {
      expect(sessionResponse).toBeTruthy();
    });

    const req = httpMock.expectOne(
      `${environment.apiBasePath}${ENDPOINT.familiesSummary}`
    );
    expect(req.request.method).toBe('POST');
    //req.flush(GET_FAMILIAS_SUMMARY_RESPONSE);
  });

  it('should return correct value on getFamiliesAnchorSummary', () => {
    const codigoEstructura: number = 2;
    const stubFamiliesAnchor = Object.values(GET_FAMILIES_ANCHOR_SUMMARY_RESPONSE);
    service.getFamiliesAnchorSummary(codigoEstructura).subscribe((sessionResponse) => {
      expect(sessionResponse).toBeTruthy();
    });

    const req = httpMock.expectOne(
      `${environment.apiBasePath}${ENDPOINT.familiesAnchorSummary}${codigoEstructura}`
    );
    expect(req.request.method).toBe('GET');
    req.flush(stubFamiliesAnchor);
  });


  it('should return correct value on checkFamiliesAnchor', () => {
    const familias: FamiliesCheckAnchorRequest = {
      "familias": [
        {
          "codigoEstructura": 2,
          "codigoFamilia": 20046,
          "versionFamilia": 367,
          "esFamiliaBorrada": false,
          "esFamiliaMMFF": false
        }
      ]
    };
    service.checkFamiliesAnchor(familias).subscribe((sessionResponse) => {
      expect(sessionResponse).toBeTruthy();
    });

    const req = httpMock.expectOne(
      `${environment.apiBasePath}${ENDPOINT.checkFamiliesAnchor}`
    );
    expect(req.request.method).toBe('POST');
    req.flush(CHECK_FAMILIES_ANCHOR_RESPONSE);
  });

  it('should return correct value on saveFamilyAnchor', () => {
    const anclaFamilia: SaveFamilyAnchorRequest = {
      "codigoFamilia": 20004,
      "codigoEstructura": 2,
      "esFamiliaMMFF": false,
      "fechaDesde": "2021-06-01 00:00:00",
      "fechaHasta": "2022-05-01 00:00:00"
    };
    service.saveFamilyAnchor(anclaFamilia).subscribe((sessionResponse) => {
      expect(sessionResponse).toBeTruthy();
    });

    const req = httpMock.expectOne(
      `${environment.apiBasePath}${ENDPOINT.saveFamilyAnchor}`
    );
    expect(req.request.method).toBe('POST');
  });
});
