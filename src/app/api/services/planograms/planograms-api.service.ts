import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { PlanogramaGenericResponse, PlanogramaResponse, PlanogramConversionTypeResponse, PlanogramsSummaryRequest, PlanogramsSummaryResponse, PlanogramVersionResponse, RefreshPlanogramRequest, SavePlanogramRequest } from 'app/api/models';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class PlanogramsApiService {

  constructor(private httpClient: HttpClient) { }

  getPlanogramById(id: number): Observable<PlanogramaResponse> {
    return this.httpClient.get<PlanogramaResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogram}/${id.toString()}`
    );
  }
  refreshPlanogram(body: RefreshPlanogramRequest): Observable<PlanogramaResponse> {
    return this.httpClient.put<PlanogramaResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramRefresh}`, body
    );
  }

  deletePlanogramById(id: number): Observable<PlanogramaGenericResponse> {
    return this.httpClient.delete<PlanogramaGenericResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogram}/${id.toString()}`
    );
  }

  publishPlanogramById(id: number): Observable<PlanogramaGenericResponse> {
    return this.httpClient.post<PlanogramaGenericResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramPublish}/${id.toString()}`,{}
    );
  }
  unpublishPlanogramById(id: number): Observable<PlanogramaGenericResponse> {
    return this.httpClient.put<PlanogramaGenericResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramUnpublish}/${id.toString()}`,{}
    );
  }
  restorePlanogramById(id: number): Observable<PlanogramaGenericResponse> {
    return this.httpClient.put<PlanogramaGenericResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramRestore}/${id.toString()}`,{}
    );
  }

  savePlanogram(body: SavePlanogramRequest): Observable<PlanogramaResponse> {
    return this.httpClient.post<PlanogramaResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramSave}`,body
    );
  }

  getPlanogramsSummary(bodyParams: PlanogramsSummaryRequest): Observable<PlanogramsSummaryResponse> {
    return this.httpClient.post<PlanogramsSummaryResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramsSummary}`, bodyParams
    );
  }

  getPlanogramsVersions(planogramId: number): Observable<PlanogramVersionResponse> {
    return this.httpClient.get<PlanogramVersionResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramsVersions}/${planogramId.toString()}`
    );
  }

  getPlanogramConversionType(): Observable<PlanogramConversionTypeResponse>{
     return this.httpClient.get<PlanogramConversionTypeResponse>(
      `${environment.apiBasePath}${ENDPOINT.planogramRackTypes}`
    );
  }
}
