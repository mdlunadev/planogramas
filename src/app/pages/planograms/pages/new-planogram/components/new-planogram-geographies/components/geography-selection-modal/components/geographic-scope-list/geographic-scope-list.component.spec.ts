import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StructuresApiService } from 'app/api/services/structures/structures-api.service';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { GeographicScopeListComponent } from './geographic-scope-list.component';

describe('GeographicScopeListComponent', () => {
  let component: GeographicScopeListComponent;
  let fixture: ComponentFixture<GeographicScopeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [GeographicScopeListComponent],
      providers: [DictionaryService, StructuresApiService]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GeographicScopeListComponent);
    component = fixture.componentInstance;
    component.structurs = [0, 1, 2, 3, 4, 5];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
