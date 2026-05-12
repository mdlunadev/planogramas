import { Overlay } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { APP_CONFIG } from '@constants';
import { MTranslateTestingModule } from '@mercadona/core/translate/testing';
import { ProposalTableComponent } from './proposal-table.component';

describe('ProposalTableComponent', () => {
  let component: ProposalTableComponent;
  let fixture: ComponentFixture<ProposalTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProposalTableComponent],
      imports: [MTranslateTestingModule.forRoot(APP_CONFIG.language)],
      providers: [Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProposalTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
