import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { MDialogRef, M_DIALOG_REF, M_DIALOG_DATA } from '@mercadona/components/dialog';
import { SendWorksModalComponent } from './send-works-modal.component';
import { CalculationDataOrderToWorks } from 'app/api/models/calculation.interface';

const model: CalculationDataOrderToWorks = {
  selectedTab: 1,
  orders: [
    {
      codigoSalida: 1,
      codigoTipoReduccion: 1,
      numOrden: 1,
      codigoTipoCaja1: 1,
      numCajasTipo1: 9,
      codigoTipoCaja2: 2,
      numCajasTipo2: 9,
      codigoTipoCaja3: 3,
      numCajasTipo3: 9,
      numCmCubas: 32.32
    }
  ]
};

describe('SendWorksModalComponent', () => {
  let component: SendWorksModalComponent;
  let fixture: ComponentFixture<SendWorksModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SendWorksModalComponent],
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
        Overlay
      ],
      imports: [MTranslateTestingModule.forRoot(APP_CONFIG.language)]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SendWorksModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
