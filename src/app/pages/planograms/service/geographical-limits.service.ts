import { Injectable } from '@angular/core';
import { GeographicalLimitsItem, GeographicalLimitsResquest } from 'app/api/models/geographies.interface';
import { GeographiesApiService } from 'app/api/services/geographies/geographies-api.service';
import { Observable } from 'rxjs';
import { pluck } from 'rxjs/operators';
import { PAPYLOAD_RULES_PENINSULA, PAPYLOAD_RULES_PENINSULA_BALEARES } from '../config/geographies-rules-payload';
import { GeographicGrouperEnum, GeographicGrouperTypes } from '../model';
import { ProvinceItem } from './../../../api/models/geographies.interface';

@Injectable({
  providedIn: 'root'
})
export class GeographicalLimitsService {
  constructor(private geographiesApiService: GeographiesApiService) {}

  getCommunities = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsItem[]> =>
    this.geographiesApiService.getCommunities(body).pipe(pluck('datos', 'items'));

  getProvinces = (body: GeographicalLimitsResquest): Observable<ProvinceItem[]> =>
    this.geographiesApiService.getProvinces(body).pipe(pluck('datos', 'items'));

  getLogisticsBlocks = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsItem[]> =>
    this.geographiesApiService.getLogisticsBlocks(body).pipe(pluck('datos', 'items'));

  getComercialZones = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsItem[]> =>
    this.geographiesApiService.getComercialZones(body).pipe(pluck('datos', 'items'));

  // eslint-disable-next-line complexity
  getCenters = (
    body: GeographicalLimitsResquest,
    isPeninsulaBaleares?: GeographicGrouperTypes
  ): Observable<GeographicalLimitsItem[]> => {
    if (isPeninsulaBaleares) {
      if (isPeninsulaBaleares === GeographicGrouperEnum.PENINSULA) {
        return this.geographiesApiService
          .getCenters({ ...body, reglas: PAPYLOAD_RULES_PENINSULA })
          .pipe(pluck('datos', 'items'));
      }
      if (isPeninsulaBaleares === GeographicGrouperEnum.PENINSULA_BALEARES) {
        return this.geographiesApiService
          .getCenters({ ...body, reglas: PAPYLOAD_RULES_PENINSULA_BALEARES })
          .pipe(pluck('datos', 'items'));
      }
    }
    return this.geographiesApiService.getCenters(body).pipe(pluck('datos', 'items'));
  };
}
