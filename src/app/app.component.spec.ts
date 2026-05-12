import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { APP_CONFIG } from '@constants';
import { environment } from '@environment';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MLoggerModule, MLoggerService } from '@mercadona/core/logger';
import { MPlatformEnvironment } from '@mercadona/core/platform';
import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
import { AppComponent } from './app.component';
import { AuthenticationService } from './core/service/auth/autentication.service';
import { MAuthTokenServiceStub } from './core/testing-utils/stub-mauthtoken-serviece';
import { MLoggerServiceStub } from './core/testing-utils/stub-mlogger-service';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        MLoggerModule.forRoot({
          logLevel: environment.logLevel
        }),
        MTranslateModule.forRoot(APP_CONFIG.language),
        TranslocoModule
      ],
      declarations: [AppComponent],
      providers: [
        MTranslateService,
        TranslocoService,
        {
          provide: MLoggerService,
          useClass: MLoggerServiceStub
        },
        AuthenticationService,
        {
          provide: MAuthTokenService,
          useClass: MAuthTokenServiceStub
        }
      ]
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('environment env must exist', () => {
    const env: MPlatformEnvironment = environment.env;
    expect(env).toBeDefined();
  });

  it('environment production must exist', () => {
    const production = environment.production;
    expect(production).toBeDefined();
  });
});
