import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { GeographiesApiService } from './geographies-api.service';


describe('GeographiesApiService', () => {
  let service: GeographiesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
       imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(GeographiesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
