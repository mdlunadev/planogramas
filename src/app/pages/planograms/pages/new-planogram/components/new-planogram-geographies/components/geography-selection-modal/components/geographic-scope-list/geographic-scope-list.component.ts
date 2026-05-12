import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { GeographicGrouperTypes, GeographicOrderScopeTypes, GeographicScope } from '@pages/planograms/model';
import { DictionaryService } from 'app/core/service/dictionary/dictionary.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-geographic-scope-list',
  templateUrl: './geographic-scope-list.component.html',
  styleUrls: ['./geographic-scope-list.component.scss']
})
export class GeographicScopeListComponent implements OnInit {
  @Output() selectGeographicScope = new EventEmitter<{ geographicScope: GeographicScope }>();
  @Input() structurs: number[];
  @Input() geographicOrderScopeSelected: GeographicOrderScopeTypes | null;
  @Input() advancedListIsEmpty = true;
  @Input() filterScope: number[] | null = null;
  @Input() disablesEdition: boolean = false;

  geographicScopeList$: Observable<GeographicScope[]>;
  geographicGrouperSelected: { codigo: GeographicGrouperTypes; descripcion: string } | null;

  get isPortugal() {
    return this.structurs.includes(1);
  }

  constructor(private dictionaryService: DictionaryService) {}

  ngOnInit(): void {
    this.geographicScopeList$ = this.dictionaryService.geographicScope$(this.isPortugal, this.filterScope);
  }
  selectScope(geographicScope: GeographicScope) {
    this.geographicOrderScopeSelected = geographicScope.codigoOrdenAmbito;
    if (geographicScope.esAgrupadorGeografico) {
      this.geographicGrouperSelected = geographicScope.codigoAgrupadorGeografico;
    }
    this.selectGeographicScope.emit({ geographicScope });
  }
  trackByFn = (index: number, item: unknown) => item;
}
