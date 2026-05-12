import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { BasketOrderTableComponent } from './basket-order-table.component';

describe('BasketOrderTableComponent', () => {
  let component: BasketOrderTableComponent;
  let fixture: ComponentFixture<BasketOrderTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BasketOrderTableComponent],
      imports: [MTranslateTestingModule.forRoot(APP_CONFIG.language)]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BasketOrderTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
