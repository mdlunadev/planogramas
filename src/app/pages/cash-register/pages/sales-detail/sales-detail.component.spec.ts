import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { MAuthTokenTestingModule } from '@mercadona/core/auth-token/testing';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { SalesDetailComponent } from './sales-detail.component';

describe('SalesDetailComponent', () => {
  let component: SalesDetailComponent;
  let fixture: ComponentFixture<SalesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesDetailComponent],
      imports: [HttpClientTestingModule, MAuthTokenTestingModule, MTranslateTestingModule.forRoot(APP_CONFIG.language)],
      providers: [CalculationService, MSnackbarService, Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SalesDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
