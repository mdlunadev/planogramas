import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MAuthTokenTestingModule } from '@mercadona/core/auth-token/testing';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { APP_CONFIG } from '@constants';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import { ProposalParamsComponent } from './proposal-params.component';

describe('ProposalParamsComponent', () => {
  let component: ProposalParamsComponent;
  let fixture: ComponentFixture<ProposalParamsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProposalParamsComponent],
      imports: [
        HttpClientTestingModule,
        MAuthTokenTestingModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language),
        ReactiveFormsModule
      ],
      providers: [MaintenanceService, MSnackbarService, Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProposalParamsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
