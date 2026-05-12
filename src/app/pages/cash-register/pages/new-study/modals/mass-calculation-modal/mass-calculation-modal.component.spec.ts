import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MDialogRef, M_DIALOG_REF, M_DIALOG_DATA } from '@mercadona/components/dialog';
import { MSnackbarService } from '@mercadona/components/snackbar';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { CalculationRequestParams } from './../../../../../../api/models/calculation.interface';
import { MassCalculationModalComponent } from './mass-calculation-modal.component';

const model: CalculationRequestParams = {
  locale: 'es_ES',
  codigoUsuarioCreacion: 'juvillen',
  datos: {
    codigoCentro: 2503,
    marcaFechas: 'P',
    tipoCalculo: 1,
    diasMasVenta: 10,
    variacion: 2,
    fechas: ['2021-03-01']
  }
};

describe('MassCalculationModalComponent', () => {
  let component: MassCalculationModalComponent;
  let fixture: ComponentFixture<MassCalculationModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MassCalculationModalComponent],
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
          useValue: model
        },
        MSnackbarService,
        Overlay
      ],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MTranslateTestingModule.forRoot(APP_CONFIG.language)
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MassCalculationModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
