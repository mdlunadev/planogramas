import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChipsBoxComponent } from './chips-box.component';

describe('ChipsBoxComponent', () => {
  let component: ChipsBoxComponent;
  let fixture: ComponentFixture<ChipsBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [],
      declarations: [ChipsBoxComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChipsBoxComponent);
    component = fixture.componentInstance;

    // Mock
    component.itemMap = {
      descripcion: 'mock',
      codigo: 0,
      esAgrupadorGeografico: false,
      agrupadorGeografico: null,
      items: [],
      esTodo: false
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
