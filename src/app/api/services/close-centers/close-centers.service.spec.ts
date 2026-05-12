import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CloseCentersService } from './close-centers.service';

describe('CloseCentersService', () => {
  let service: CloseCentersService;
  let httpMock: HttpTestingController;
  let injector: TestBed;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CloseCentersService],
    });
    service = TestBed.inject(CloseCentersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
