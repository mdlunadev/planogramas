import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { PlanogramsApiService } from 'app/api/services/planograms/planograms-api.service';
import { PlanogramVersionModalComponent } from './planogram-version-modal.component';

describe('PlanogramVersionModalComponent', () => {
  let component: PlanogramVersionModalComponent;
  let fixture: ComponentFixture<PlanogramVersionModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [PlanogramVersionModalComponent],
      providers: [PlanogramService, PlanogramsApiService]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanogramVersionModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
