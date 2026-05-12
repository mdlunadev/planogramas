import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { ReductionOrderTableComponent } from './reduction-order-table.component';

describe('ReductionOrderTableComponent', () => {
  let component: ReductionOrderTableComponent;
  let fixture: ComponentFixture<ReductionOrderTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReductionOrderTableComponent],
      imports: [MTranslateTestingModule.forRoot(APP_CONFIG.language)]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReductionOrderTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
