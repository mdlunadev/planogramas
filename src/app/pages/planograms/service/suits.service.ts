import { Injectable } from '@angular/core';
import { FamiliasSummary, Planograma, SuitsSummaryItem } from 'app/api/models';
import { PlanogramLocalDataService } from 'app/core/service/planogram-local-data.service';
import { from, Observable } from 'rxjs';
import { map, pluck } from 'rxjs/operators';
import { NewPlanogramService } from './new-planogram.service';
import { PlanogramService } from './planogram.service';

@Injectable({
  providedIn: 'root'
})
export class SuitsService {
  constructor(
    private planogramLocalDataService: PlanogramLocalDataService,
    private planogrmaService: PlanogramService,
    private newPlanogramService: NewPlanogramService
  ) {}

  getTallasSummary = (familiasSummary: FamiliasSummary[]): Observable<SuitsSummaryItem[]> => {
    const familiasSummaryRequest = this.newPlanogramService.saveFamiliasMap(familiasSummary);
    return from(this.planogramLocalDataService.getSuitsSummary()).pipe(pluck('datos', 'items'));
  };

  getTallaById = (id: number): Observable<Planograma> =>
    from(this.planogramLocalDataService.getSuitPlanogramById(id)).pipe(
      map((p) => this.planogrmaService.planogramResponseMap(p))
    );
}
