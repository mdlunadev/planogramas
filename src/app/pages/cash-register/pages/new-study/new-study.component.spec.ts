import { Overlay } from '@angular/cdk/overlay';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { APP_CONFIG } from '@constants';
import { MAuthTokenTestingModule } from '@mercadona/core/auth-token/testing';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { NewStudyComponent } from './new-study.component';

describe('NewStudyComponent', () => {
  let component: NewStudyComponent;
  let fixture: ComponentFixture<NewStudyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewStudyComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        MAuthTokenTestingModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language),
        ReactiveFormsModule
      ],
      providers: [CalculationService, MSnackbarService, Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewStudyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
