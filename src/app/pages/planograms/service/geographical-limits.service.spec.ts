import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { GeographiesApiService } from './../../../api/services/geographies/geographies-api.service';
import { GeographicalLimitsService } from './geographical-limits.service';

describe('GeographicalLimitsService', () => {
  let service: GeographicalLimitsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GeographiesApiService]
    });
    service = TestBed.inject(GeographicalLimitsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
