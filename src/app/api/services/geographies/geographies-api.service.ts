import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { D_CET_TIPO_AMBITO, D_CET_TIPO_AMBITO_PT } from '@pages/planograms/config/geographic-scope-grouper';
import { GeographicScope } from '@pages/planograms/model';
import { GeographicalLimitsResponse, GeographicalLimitsResquest, ProvinceResponse } from 'app/api/models/geographies.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeographiesApiService {
  locale: string;

  constructor(private httpClient: HttpClient) {
    this.locale = 'es-ES'
  }

  getGeogrphicScopes(isPortugal: boolean, filterScope: number[] | null): Observable<GeographicScope[]> {
    const TIPO_AMBITO = isPortugal ? D_CET_TIPO_AMBITO_PT : D_CET_TIPO_AMBITO
    return filterScope && filterScope.length ? of(TIPO_AMBITO.filter(f => !filterScope.includes(f.codigoOrdenAmbito))) : of(TIPO_AMBITO);
  }

  getCommunities = (body: GeographicalLimitsResquest): Observable<GeographicalLimitsResponse> => {
    return this.httpClient.post<GeographicalLimitsResponse>(`${environment.apiBasePath}${ENDPOINT.consultCommunities}`, {...body});
  }

  getProvinces= (body: GeographicalLimitsResquest): Observable<ProvinceResponse> => {
    return this.httpClient.post<ProvinceResponse>(`${environment.apiBasePath}${ENDPOINT.consultProvinces}`, {...body});
  }

  getLogisticsBlocks= (body: GeographicalLimitsResquest): Observable<GeographicalLimitsResponse> => {
    return this.httpClient.post<GeographicalLimitsResponse>(`${environment.apiBasePath}${ENDPOINT.consultLogisticsBlocks}`, {...body});
  }

  getComercialZones= (body: GeographicalLimitsResquest): Observable<GeographicalLimitsResponse> => {
    return this.httpClient.post<GeographicalLimitsResponse>(`${environment.apiBasePath}${ENDPOINT.consultComercialZones}`, {...body});
  }

  getCenters= (body: GeographicalLimitsResquest): Observable<GeographicalLimitsResponse> => {
    return this.httpClient.post<GeographicalLimitsResponse>(`${environment.apiBasePath}${ENDPOINT.consultCenters}`, {...body, locale: this.locale});
  }
}
