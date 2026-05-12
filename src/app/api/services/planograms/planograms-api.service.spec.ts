import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PlanogramsApiService } from './planograms-api.service';


describe('PlanogramsApiService', () => {
  let service: PlanogramsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
       imports: [HttpClientTestingModule],
       providers:[PlanogramsApiService]
    });
    service = TestBed.inject(PlanogramsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
