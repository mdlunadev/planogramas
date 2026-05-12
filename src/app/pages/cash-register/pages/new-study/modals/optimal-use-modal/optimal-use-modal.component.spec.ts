import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MDialogRef, M_DIALOG_REF, M_DIALOG_DATA } from '@mercadona/components/dialog';
import { OptimalUseModalComponent } from './optimal-use-modal.component';
import { NeedOptimalUseModalSummary } from 'app/api/models/need-data.interface';

const model: NeedOptimalUseModalSummary = {
  selectedNeed: {
    numCajasEAC: 1,
    numCajasNecesidad: 2,
    codigoSalida: 1,
    numTramosCriticos: 4,
    marcaUsoOptimo: 0,
    fechaNecesidad: '2021-01-04',
    numVentaEuros: 88888
  },
  optimalUse: [
    {
      numNecesidad: 1,
      numEAC: 2,
      numTramosCriticos: 4,
      codigoTipoNecesidad: 5,
      datosNecesidadPositiva: [],
      datosNecesidadNegativa: []
    }
  ]
};

describe('OptimalUseModalComponent', () => {
  let component: OptimalUseModalComponent;
  let fixture: ComponentFixture<OptimalUseModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OptimalUseModalComponent],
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
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OptimalUseModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
