import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { StructuresApiService } from './structures-api.service';


describe('StructuresApiService', () => {
  let service: StructuresApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
       imports: [HttpClientTestingModule],
       providers:[StructuresApiService]
    });
    service = TestBed.inject(StructuresApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
