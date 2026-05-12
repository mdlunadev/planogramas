import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { MDialogService, MDialogConfig } from '@mercadona/components/dialog';
import { StudySearchComponent } from './study-search.component';

describe('StudySearchComponent', () => {
  //let component: StudySearchComponent;
  let fixture: ComponentFixture<StudySearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StudySearchComponent],
      imports: [FormsModule, ReactiveFormsModule],
      providers: [
        // { MDialogService, useValue: {} },
        // { provide: MDialogConfig, data: {} }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StudySearchComponent);
    //component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
