import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { APP_CONFIG } from '@constants';
import { MLoggerService } from '@mercadona/core/logger';
import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { MLoggerServiceStub } from 'app/core/testing-utils/stub-mlogger-service';
import { PlanogramMenuComponent } from './planogram-menu.component';

describe('PlanogramMenuComponent', () => {
  let component: PlanogramMenuComponent;
  let fixture: ComponentFixture<PlanogramMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanogramMenuComponent],
      imports: [
        HttpClientTestingModule,
        TranslocoModule,
        MTranslateModule.forRoot(APP_CONFIG.language),
        RouterTestingModule.withRoutes([])
      ],
      providers: [
        MTranslateService,
        TranslocoService,
        {
          provide: MLoggerService,
          useClass: MLoggerServiceStub
        },
        PlanogramService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanogramMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
