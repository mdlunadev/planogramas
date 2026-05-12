import { Injectable } from '@angular/core';
import { FamiliasSummary, Planograma, SuitsSummaryItem } from 'app/api/models';
import { SizesApiService } from 'app/api/services/sizes/sizes-api.service';
import { Observable } from 'rxjs';
import { map, pluck } from 'rxjs/operators';
import { NewPlanogramService } from './new-planogram.service';
import { PlanogramService } from './planogram.service';

@Injectable({
  providedIn: 'root'
})
export class SuitsService {
  constructor(
    private sizesApiService: SizesApiService,
    private planogrmaService: PlanogramService,
    private newPlanogramService: NewPlanogramService
  ) {}

  getTallasSummary = (familiasSummary: FamiliasSummary[]): Observable<SuitsSummaryItem[]> => {
    const familiasSummaryRequest = this.newPlanogramService.saveFamiliasMap(familiasSummary);
    return this.sizesApiService.getTallasSummary(familiasSummaryRequest).pipe(pluck('datos', 'items'));
  };

  getTallaById = (id: number): Observable<Planograma> =>
    this.sizesApiService.getTallaById(id).pipe(map((p) => this.planogrmaService.planogramResponseMap(p)));
}
