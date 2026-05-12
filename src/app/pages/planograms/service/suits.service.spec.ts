import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SizesApiService } from 'app/api/services/sizes/sizes-api.service';
import { SuitsService } from './suits.service';

describe('SuitsService', () => {
  let service: SuitsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SizesApiService]
    });
    service = TestBed.inject(SuitsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
