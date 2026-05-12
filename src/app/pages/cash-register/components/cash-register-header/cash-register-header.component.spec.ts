import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CashRegisterHeaderComponent } from './cash-register-header.component';

describe('CashRegisterHeaderComponent', () => {
  let component: CashRegisterHeaderComponent;
  let fixture: ComponentFixture<CashRegisterHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CashRegisterHeaderComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CashRegisterHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
