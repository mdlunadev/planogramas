import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { FamiliasPlanogramsSummaryRequest, PlanogramaResponse, SuitsSummaryResponse } from 'app/api/models';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SizesApiService {

  constructor(private httpClient: HttpClient) { }

  getTallasSummary = (familias: FamiliasPlanogramsSummaryRequest[]): Observable<SuitsSummaryResponse> =>
    this.httpClient.post<SuitsSummaryResponse>(`${environment.apiBasePath}${ENDPOINT.sizeSummary}`, {familias});

  getTallaById = (id: number): Observable<PlanogramaResponse> =>
    this.httpClient.get<PlanogramaResponse>(`${environment.apiBasePath}${ENDPOINT.size}/${id}`);
}
