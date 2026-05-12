import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PlanogramsApiService } from 'app/api/services/planograms/planograms-api.service';
import { PlanogramService } from './planogram.service';

describe('PlanogramService', () => {
  let service: PlanogramService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PlanogramsApiService]
    });
    service = TestBed.inject(PlanogramService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
