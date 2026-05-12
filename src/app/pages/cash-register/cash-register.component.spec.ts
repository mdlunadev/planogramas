import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { CashRegisterComponent } from './cash-register.component';

describe('CashRegisterComponent', () => {
  let component: CashRegisterComponent;
  let fixture: ComponentFixture<CashRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CashRegisterComponent],
      imports: [MTranslateTestingModule.forRoot(APP_CONFIG.language)]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CashRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
