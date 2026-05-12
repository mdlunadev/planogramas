import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { APP_CONFIG } from '@constants';
import { MAuthTokenTestingModule } from '@mercadona/core/auth-token/testing';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { HistoricalFilterFormComponent } from './historical-filter-form.component';

describe('HistoricalFilterFormComponent', () => {
  let component: HistoricalFilterFormComponent;
  let fixture: ComponentFixture<HistoricalFilterFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HistoricalFilterFormComponent],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MAuthTokenTestingModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language)
      ],
      providers: [Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoricalFilterFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
