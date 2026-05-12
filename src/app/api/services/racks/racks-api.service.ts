import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { RacksListResponse } from '@pages/planograms/model';
import { FamiliasPlanogramsSummaryRequest } from 'app/api/models';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RacksApiService {

  constructor(private httpClient: HttpClient) { }

  getRacksSummary(familias: FamiliasPlanogramsSummaryRequest[]): Observable<RacksListResponse>{
    return this.httpClient.post<RacksListResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramRackSummary}`, {familias}
    );
  }
}
