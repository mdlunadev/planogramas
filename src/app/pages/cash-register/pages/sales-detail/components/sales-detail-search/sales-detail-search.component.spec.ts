import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { APP_CONFIG } from '../../../../../../app-config.constants';
import { SalesDetailComponent } from '../../sales-detail.component';
// import { MDialogService, MDialogConfig } from '@mercadona/components/dialog';

describe('SalesDetailComponent', () => {
  //let component: SalesDetailComponent;
  let fixture: ComponentFixture<SalesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SalesDetailComponent],
      imports: [FormsModule, ReactiveFormsModule, MTranslateTestingModule.forRoot(APP_CONFIG.language)],
      providers: [
        // { MDialogService, useValue: {} },
        // { provide: MDialogConfig, data: {} }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SalesDetailComponent);
    //component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
