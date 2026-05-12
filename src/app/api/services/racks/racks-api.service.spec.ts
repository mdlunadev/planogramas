import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RacksApiService } from './racks-api.service';


describe('RacksApiService', () => {
  let service: RacksApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports:[HttpClientTestingModule]
    });
    service = TestBed.inject(RacksApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
