import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportHeaderIslaComponent } from './support-header-isla.component';

describe('SupportHeaderIslaComponent', () => {
  let component: SupportHeaderIslaComponent;
  let fixture: ComponentFixture<SupportHeaderIslaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SupportHeaderIslaComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SupportHeaderIslaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
