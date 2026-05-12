import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MTranslatePipe } from '@mercadona/core/translate';
import { StructuresApiService } from 'app/api/services/structures/structures-api.service';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { CommonTestingModule } from 'app/core/testing-utils/common-testing.module';
import { NewPlanogramSuitsComponent } from './new-planogram-suits.component';

describe('NewPlanogramSuitsComponent', () => {
  let component: NewPlanogramSuitsComponent;
  let fixture: ComponentFixture<NewPlanogramSuitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, CommonTestingModule],
      declarations: [NewPlanogramSuitsComponent, MTranslatePipe],
      providers: [DictionaryService, StructuresApiService, FormBuilder]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewPlanogramSuitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
