import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { FamiliasAnclaSummaryResponse, FamiliasSummaryResponse, FamiliesCheckAnchorDatosResponse, FamiliesCheckAnchorRequest, FamiliesCheckAnchorResponse, SaveFamilyAnchorRequest, SaveFamilyAnchorResponse } from 'app/api/models/familias.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class FamiliesApiService {
  constructor(private httpClient: HttpClient) {}

  getFamiliesSummary(codigosEstructura: number[], esTodo: boolean, esBorrada: boolean, esMMFF?: boolean): Observable<FamiliasSummaryResponse> {
    return this.httpClient.post<FamiliasSummaryResponse>(
      `${environment.apiBasePath}${ENDPOINT.familiesSummary}`, esMMFF !== undefined ?  {codigosEstructura, esTodo, esBorrada, esMMFF} : {codigosEstructura, esTodo, esBorrada}
    );
  }

  getFamiliesAnchorSummary(codigoEstructura: number): Observable<FamiliasAnclaSummaryResponse> {
    return this.httpClient.get<FamiliasAnclaSummaryResponse>(`${environment.apiBasePath}${ENDPOINT.familiesAnchorSummary}${codigoEstructura}`)
  }

  saveFamilyAnchor(body: SaveFamilyAnchorRequest): Observable<SaveFamilyAnchorResponse> {
    return this.httpClient.post<SaveFamilyAnchorResponse>(
      `${environment.apiBasePath}${ENDPOINT.saveFamilyAnchor}`,body
    );
  }

  checkFamiliesAnchor(body: FamiliesCheckAnchorRequest): Observable<FamiliesCheckAnchorDatosResponse> {
    return this.httpClient.post<FamiliesCheckAnchorResponse>(
      `${environment.apiBasePath}${ENDPOINT.checkFamiliesAnchor}`,body
    ).pipe(map((m) =>  m.datos));
  }
}
