import { Overlay } from '@angular/cdk/overlay';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { APP_CONFIG } from '@constants';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MLoggerService } from '@mercadona/core/logger';
import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
import { TranslocoModule } from '@ngneat/transloco';
import { MAuthTokenServiceStub } from 'app/core/testing-utils/stub-mauthtoken-serviece';
import { MLoggerServiceStub } from 'app/core/testing-utils/stub-mlogger-service';
import { NewPlanogramStepperComponent } from './new-planogram-stepper.component';

describe('NewPlanogramStepperComponent', () => {
  let component: NewPlanogramStepperComponent;
  let fixture: ComponentFixture<NewPlanogramStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewPlanogramStepperComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule.withRoutes([]),
        TranslocoModule,
        MTranslateModule.forRoot(APP_CONFIG.language)
      ],
      providers: [
        {
          provide: MLoggerService,
          useClass: MLoggerServiceStub
        },
        {
          provide: MAuthTokenService,
          useClass: MAuthTokenServiceStub
        },
        MTranslateService,
        MSnackbarService,
        Overlay
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewPlanogramStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
