import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { APP_CONFIG } from '@constants';
import { MAuthTokenTestingModule } from '@mercadona/core/auth-token/testing';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { MDialogRef, M_DIALOG_REF, M_DIALOG_DATA } from '@mercadona/components/dialog';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { MaintenanceService } from 'app/api/services/maintenance/maintenance.service';
import { EditProposalModalComponent } from './edit-proposal-modal.component';
import { ProposalDialogParams } from 'app/api/models/maintenance.interface';

const data: ProposalDialogParams = {
  modalType: 'edit',
  needSelected: 0,
  limitSelected: 5,
  growths: [
    {
      numNecesidadEAC: 0,
      numLimiteTramoEAC: 0,
      numLimiteCrecimientoEAC: 0,
      numNecesidadResultadoEAC: 0,
      descLimiteCrecimientoEAC: '',
      descNecesidadResultadoEAC: '',
      numNecesidadEFC: 0,
      numLimiteTramoEFC: 0,
      numLimiteCrecimientoEFC: 0,
      numNecesidadResultadoEFC: 0
    }
  ],
  needs: []
};

describe('EditProposalModalComponent', () => {
  let component: EditProposalModalComponent;
  let fixture: ComponentFixture<EditProposalModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditProposalModalComponent],
      providers: [
        {
          provide: MDialogRef,
          useValue: {}
        },
        {
          provide: M_DIALOG_REF,
          useValue: {}
        },
        {
          provide: M_DIALOG_DATA,
          useValue: data
        },
        MaintenanceService,
        MSnackbarService,
        Overlay
      ],
      imports: [
        HttpClientTestingModule,
        MAuthTokenTestingModule,
        FormsModule,
        ReactiveFormsModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language)
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditProposalModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
