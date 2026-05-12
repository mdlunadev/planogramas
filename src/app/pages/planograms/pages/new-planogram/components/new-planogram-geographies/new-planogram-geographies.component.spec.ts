import { Overlay } from '@angular/cdk/overlay';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MDialogService } from '@mercadona/components/dialog';
import { MTranslatePipe } from '@mercadona/core/translate';
import { StructuresApiService } from 'app/api/services/structures/structures-api.service';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { CommonTestingModule } from 'app/core/testing-utils/common-testing.module';
import { NewPlanogramGeographiesComponent } from './new-planogram-geographies.component';

describe('NewPlanogramGeographiesComponent', () => {
  let component: NewPlanogramGeographiesComponent;
  let fixture: ComponentFixture<NewPlanogramGeographiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([]), CommonTestingModule],
      declarations: [NewPlanogramGeographiesComponent, MTranslatePipe],
      providers: [DictionaryService, StructuresApiService, MDialogService, Overlay]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewPlanogramGeographiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
