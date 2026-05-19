import { Injectable } from '@angular/core';
import { D_CET_TIPO_AMBITO, D_CET_TIPO_AMBITO_PT } from '@pages/planograms/config/geographic-scope-grouper';
import { GeographicScope, RackListItem } from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { FamiliasSummary, PlanogramConversionType, Structures } from 'app/api/models';
import { SaveFamilyAnchorRequest } from 'app/api/models/familias.interface';
import { BehaviorSubject, from, Observable } from 'rxjs';
import { finalize, map, pluck, tap } from 'rxjs/operators';
import { PlanogramLocalDataService } from '../planogram-local-data.service';

@Injectable({
  providedIn: 'root'
})
export class DictionaryService {
  private structuresDictionarySource = new BehaviorSubject<Structures[]>([]);
  private planogramConversionTypesDictionarySource = new BehaviorSubject<PlanogramConversionType[]>([]);

  private pendingRequestStructure = false;
  private pendingRequestPlanogramConversionTypes = false;

  get structures$() {
    return this.structuresDictionarySource.pipe(
      tap((structures) => {
        if (!structures.length) {
          this.fetchStructures();
        }
      })
    );
  }
  get planogramConversionTypes$() {
    return this.planogramConversionTypesDictionarySource.pipe(
      tap((planogramConverisonTypes) => {
        if (!planogramConverisonTypes.length) {
          this.fetchPlanogramConversionTypes();
        }
      })
    );
  }

  constructor(
    private planogramLocalDataService: PlanogramLocalDataService,
    private newPlanogramService: NewPlanogramService
  ) {}

  private fetchStructures = () => {
    if (this.pendingRequestStructure) {
      return;
    }
    this.pendingRequestStructure = true;
    // clear current data when is loading
    if (this.structuresDictionarySource.getValue().length > 0) {
      this.structuresDictionarySource.next([]);
    }

    from(this.planogramLocalDataService.getStructures())
      .pipe(
        pluck('datos', 'items'),
        finalize(() => {
          this.pendingRequestStructure = false;
        })
      )
      .subscribe((structures) => {
        this.structuresDictionarySource.next(structures);
      });
  };

  private fetchPlanogramConversionTypes = () => {
    if (this.pendingRequestPlanogramConversionTypes) {
      return;
    }
    this.pendingRequestPlanogramConversionTypes = true;
    // clear current data when is loading
    if (this.planogramConversionTypesDictionarySource.getValue().length > 0) {
      this.planogramConversionTypesDictionarySource.next([]);
    }

    from(this.planogramLocalDataService.getPlanogramConversionTypes())
      .pipe(
        pluck('datos', 'items'),
        finalize(() => {
          this.pendingRequestPlanogramConversionTypes = false;
        })
      )
      .subscribe((planogramRackType) => {
        this.planogramConversionTypesDictionarySource.next(planogramRackType);
      });
  };

  getPlanogramRackList = (familiasSelecte: FamiliasSummary[]): Observable<RackListItem[]> => {
    const familias = this.newPlanogramService.saveFamiliasMap(familiasSelecte);
    return from(this.planogramLocalDataService.getRacksSummary()).pipe(pluck('datos', 'items'));
  };

  getFamilies = (structureId: number[], esTodo = false, esBorrada = false, esMMFF?: boolean) =>
    from(this.planogramLocalDataService.getFamilies(structureId, esTodo, esBorrada, esMMFF)).pipe(
      map((m) => m.datos.items.map((f) => ({ ...f, descripcionFamiliaOriginal: f.descripcionFamilia })))
    );

  getFamiliesAnchor = (structureId: number) =>
    from(this.planogramLocalDataService.getFamiliesAnchor(structureId)).pipe(
      map((m) => m.datos.items.map((f) => ({ ...f })))
    );

  saveFamilyAnchor = (body: SaveFamilyAnchorRequest) => from(this.planogramLocalDataService.saveFamilyAnchor(body));

  geographicScope$ = (isPortugal: boolean, filterScope: number[] | null): Observable<GeographicScope[]> =>
    from(
      Promise.resolve(
        filterScope && filterScope.length
          ? (isPortugal ? D_CET_TIPO_AMBITO_PT : D_CET_TIPO_AMBITO).filter(
              (scope) => !filterScope.includes(scope.codigoOrdenAmbito)
            )
          : isPortugal
          ? D_CET_TIPO_AMBITO_PT
          : D_CET_TIPO_AMBITO
      )
    );
}
