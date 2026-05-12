import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { APP_CONFIG } from '@constants';
import { MAuthTokenTestingModule } from '@mercadona/core/auth-token/testing';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { HistoricalSearchComponent } from './historical-search.component';

describe('HistoricalSearchComponent', () => {
  let component: HistoricalSearchComponent;
  let fixture: ComponentFixture<HistoricalSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HistoricalSearchComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        MAuthTokenTestingModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language)
      ],
      providers: [MSnackbarService]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoricalSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
