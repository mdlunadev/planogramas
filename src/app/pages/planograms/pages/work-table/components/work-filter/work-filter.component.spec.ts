import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { APP_CONFIG } from '@constants';
import { MLoggerService } from '@mercadona/core/logger';
import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
import { FamiliesApiService } from 'app/api/services/families/families-api.service';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { MLoggerServiceStub } from 'app/core/testing-utils/stub-mlogger-service';
import { WorkFilterComponent } from './work-filter.component';

describe('WorkFilterComponent', () => {
  let component: WorkFilterComponent;
  let fixture: ComponentFixture<WorkFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WorkFilterComponent],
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
        DictionaryService,
        FamiliesApiService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WorkFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should change anchor', () => {
    component.anchorFromLoaded = { month: 7, year: 2021 };
    component.anchorToLoaded = { month: 6, year: 2022 };
    component.anchorFrom = { month: 7, year: 2022 };
    component.anchorTo = { month: 6, year: 2022 };
    expect(component.comprobarCambioFecha()).toBeTrue();
  });

  it('should not change anchor', () => {
    component.anchorFromLoaded = { month: 7, year: 2022 };
    component.anchorToLoaded = { month: 6, year: 2022 };
    component.anchorFrom = { month: 7, year: 2022 };
    component.anchorTo = { month: 6, year: 2022 };
    expect(component.comprobarCambioFecha()).toBeFalse();
  });

  it('should be real anchor range', () => {
    component.anchorFrom = { month: 7, year: 2022 };
    component.anchorTo = { month: 8, year: 2022 };
    expect(component.comprobarDesdeMenorHasta()).toBeTrue();
  });

  it('should not be real anchor range', () => {
    component.anchorFrom = { month: 8, year: 2022 };
    component.anchorTo = { month: 7, year: 2022 };
    expect(component.comprobarDesdeMenorHasta()).toBeFalse();
  });

  it('should be two years anchor limit', () => {
    component.currentMonth = 7;
    component.currentYear = 2022;
    component.anchorFrom = { month: 6, year: 2020 };
    component.anchorTo = { month: 5, year: 2022 };
    expect(component.comprobarLimitesAncla()).toBeTrue();
  });
  it('should not be two years anchor limit', () => {
    component.currentMonth = 7;
    component.currentYear = 2022;
    component.anchorFrom = { month: 6, year: 2020 };
    component.anchorTo = { month: 6, year: 2022 };
    expect(component.comprobarLimitesAncla()).toBeFalse();
  });
});
