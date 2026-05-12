import { Overlay } from '@angular/cdk/overlay';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { APP_CONFIG } from '@constants';
import { environment } from '@environment';
import { MDialogService } from '@mercadona/components/dialog';
import { MPaginatorModule } from '@mercadona/components/paginator';
import { MTableDataSource } from '@mercadona/components/table';
import { MAuthTokenModule, MAuthTokenService } from '@mercadona/core/auth-token';
import { MLoggerService } from '@mercadona/core/logger';
import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { PlanogramsSummaryItem } from 'app/api/models/planograms.interface';
import { MAuthTokenServiceStub } from 'app/core/testing-utils/stub-mauthtoken-serviece';
import { MLoggerServiceStub } from 'app/core/testing-utils/stub-mlogger-service';
import { PlanogramTableComponent } from './planogram-table.component';

describe('PlanogramTableComponent', () => {
  let component: PlanogramTableComponent;
  let fixture: ComponentFixture<PlanogramTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanogramTableComponent],
      imports: [
        MPaginatorModule,
        HttpClientTestingModule,
        TranslocoModule,
        MTranslateModule.forRoot(APP_CONFIG.language),
        MAuthTokenModule.forRoot({
          authOnAppStart: true,
          clientId: environment.configToken.clientId,
          stsServer: environment.configToken.stsServer,
          resource: environment.configToken.resource,
          scope: environment.configToken.scope,
          restServices: [environment.restService]
        }),
        MPaginatorModule,
        HttpClientTestingModule,
        RouterTestingModule.withRoutes([])
      ],
      providers: [
        MTranslateService,
        TranslocoService,
        {
          provide: MLoggerService,
          useClass: MLoggerServiceStub
        },
        {
          provide: MAuthTokenService,
          useClass: MAuthTokenServiceStub
        },
        MDialogService,
        Overlay,
        PlanogramService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanogramTableComponent);
    component = fixture.componentInstance;

    // TODO
    const data: PlanogramsSummaryItem[] = [];
    component.dataSource = new MTableDataSource(data);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
