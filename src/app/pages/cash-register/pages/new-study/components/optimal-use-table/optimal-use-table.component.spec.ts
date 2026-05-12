import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';

import { OptimalUseTableComponent } from './optimal-use-table.component';

describe('OptimalUseTableComponent', () => {
  let component: OptimalUseTableComponent;
  let fixture: ComponentFixture<OptimalUseTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OptimalUseTableComponent],
      imports: [MTranslateTestingModule.forRoot(APP_CONFIG.language)]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OptimalUseTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
