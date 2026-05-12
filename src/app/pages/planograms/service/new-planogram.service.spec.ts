import { TestBed } from '@angular/core/testing';

import { NewPlanogramService } from './new-planogram.service';

describe('NewPlanogramService', () => {
  let service: NewPlanogramService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewPlanogramService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
