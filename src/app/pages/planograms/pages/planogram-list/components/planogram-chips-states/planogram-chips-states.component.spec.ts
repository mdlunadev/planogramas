import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanogramChipsStatesComponent } from './planogram-chips-states.component';

describe('PlanogramChipsStatesComponent', () => {
  let component: PlanogramChipsStatesComponent;
  let fixture: ComponentFixture<PlanogramChipsStatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanogramChipsStatesComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanogramChipsStatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
