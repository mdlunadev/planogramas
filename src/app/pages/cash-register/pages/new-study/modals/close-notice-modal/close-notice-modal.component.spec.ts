import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { CloseNoticeModalComponent } from './close-notice-modal.component';
import { CalculationService } from 'app/api/services/calculation/calculation.service';

describe('CloseNoticeModalComponent', () => {
  let component: CloseNoticeModalComponent;
  let fixture: ComponentFixture<CloseNoticeModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CloseNoticeModalComponent],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language)
      ],
      providers: [CalculationService, MSnackbarService, Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CloseNoticeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
