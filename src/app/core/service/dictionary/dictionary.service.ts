import { Injectable } from '@angular/core';
import { GeographicScope, RackListItem } from '@pages/planograms/model';
import { NewPlanogramService } from '@pages/planograms/service/new-planogram.service';
import { FamiliasSummary, PlanogramConversionType, Structures } from 'app/api/models';
import { FamiliesApiService, GeographiesApiService, StructuresApiService } from 'app/api/services';
import { PlanogramsApiService } from 'app/api/services/planograms/planograms-api.service';
import { RacksApiService } from 'app/api/services/racks/racks-api.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { finalize, map, pluck, tap } from 'rxjs/operators';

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
    private structuresService: StructuresApiService,
    private familiesService: FamiliesApiService,
    private geographiesApiService: GeographiesApiService,
    private planogramsApiService: PlanogramsApiService,
    private racksApiService: RacksApiService,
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

    this.structuresService
      .getStructures()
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

    this.planogramsApiService
      .getPlanogramConversionType()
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
    return this.racksApiService.getRacksSummary(familias).pipe(pluck('datos', 'items'));
  };

  getFamilies = (structureId: number[], esTodo = true, esBorrada = false, esMMFF?: boolean) =>
    this.familiesService
      .getFamiliesSummary(structureId, esTodo, esBorrada, esMMFF)
      .pipe(map((m) => m.datos.items.map((f) => ({ ...f, descripcionFamiliaOriginal: f.descripcionFamilia }))));

  getFamiliesAnchor = (structureId: number) =>
    this.familiesService.getFamiliesAnchorSummary(structureId).pipe(map((m) => m.datos.items.map((f) => ({ ...f }))));

  geographicScope$ = (isPortugal: boolean, filterScope: number[] | null): Observable<GeographicScope[]> =>
    this.geographiesApiService.getGeogrphicScopes(isPortugal, filterScope);
}
