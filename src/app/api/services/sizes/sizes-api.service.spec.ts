import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SizesApiService } from './sizes-api.service';


describe('SizesApiService', () => {
  let service: SizesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports:[HttpClientTestingModule]
    });
    service = TestBed.inject(SizesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
