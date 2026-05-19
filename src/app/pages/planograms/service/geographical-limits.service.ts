import { Injectable } from '@angular/core';
import { GeographicalLimitsItem, GeographicalLimitsResquest } from 'app/api/models/geographies.interface';
import { PlanogramLocalDataService } from 'app/core/service/planogram-local-data.service';
import { from, Observable } from 'rxjs';
import { PAPYLOAD_RULES_PENINSULA, PAPYLOAD_RULES_PENINSULA_BALEARES } from '../config/geographies-rules-payload';
import { GeographicGrouperEnum, GeographicGrouperTypes } from '../model';
import { ProvinceItem } from './../../../api/models/geographies.interface';

@Injectable({
  providedIn: 'root'
})
export class GeographicalLimitsService {
  constructor(private planogramLocalDataService: PlanogramLocalDataService) {}

  getCommunities = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsItem[]> =>
    from(this.planogramLocalDataService.getCommunities());

  getProvinces = (body: GeographicalLimitsResquest): Observable<ProvinceItem[]> =>
    from(this.planogramLocalDataService.getProvinces());

  getLogisticsBlocks = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsItem[]> =>
    from(this.planogramLocalDataService.getLogisticsBlocks());

  getComercialZones = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsItem[]> =>
    from(this.planogramLocalDataService.getComercialZones());

  // eslint-disable-next-line complexity
  getCenters = (
    body: GeographicalLimitsResquest,
    isPeninsulaBaleares?: GeographicGrouperTypes
  ): Observable<GeographicalLimitsItem[]> => {
    if (isPeninsulaBaleares) {
      if (isPeninsulaBaleares === GeographicGrouperEnum.PENINSULA) {
        const peninsulaBody = { ...body, reglas: PAPYLOAD_RULES_PENINSULA };
        return from(this.planogramLocalDataService.getCenters());
      }
      if (isPeninsulaBaleares === GeographicGrouperEnum.PENINSULA_BALEARES) {
        const peninsulaBalearesBody = { ...body, reglas: PAPYLOAD_RULES_PENINSULA_BALEARES };
        return from(this.planogramLocalDataService.getCenters());
      }
    }
    return from(this.planogramLocalDataService.getCenters());
  };
}
