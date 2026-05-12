import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import {
  MaintenanceRequest,
  MaintenanceSaveResponse,
  GeneralParamsRequest,
  GeneralParamsResponse,
  GeneralParamsSaveRequest,
  GeneralParamsSaveResponse,
  ReductionParamsResponse,
  ReductionParamsSaveRequest,
  OpeningParamsResponse,
  OpeningParamsSaveRequest,
  ProposalParamsRequest,
  ProposalParamsResponse,
  ProposalParamsSaveRequest,
  ProposalParamsDelete
} from 'app/api/models/maintenance.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MaintenanceService {

  constructor(private httpClient: HttpClient) { }

  getGeneralParamsMocky(): Observable<GeneralParamsResponse>{
    const url = 'https://run.mocky.io/v3/98d8205c-8394-4126-859d-ac4a0a2e084e';
    return this.httpClient.get<GeneralParamsResponse>(url);
  }

  getGeneralParams(requestBody: GeneralParamsRequest): Observable<GeneralParamsResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.getGeneralParamsRequest}`;
    return this.httpClient.post<GeneralParamsResponse>(url, requestBody);
  }

  saveGeneralParams(requestBody: GeneralParamsSaveRequest): Observable<GeneralParamsSaveResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.saveGeneralParamsRequest}`;
    return this.httpClient.post<GeneralParamsSaveResponse>(url, requestBody);
  }

  getReductionParamsMocky(): Observable<ReductionParamsResponse>{
    const url = 'https://run.mocky.io/v3/f6da3278-9ecd-4b3e-8fc1-44916ea57e26';
    return this.httpClient.get<ReductionParamsResponse>(url);
  }

  getReductionParams(requestBody: MaintenanceRequest): Observable<ReductionParamsResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.getReductionParamsRequest}`;
    return this.httpClient.post<ReductionParamsResponse>(url, requestBody);
  }

  saveReductionParams(requestBody: ReductionParamsSaveRequest): Observable<MaintenanceSaveResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.saveReductionParamsRequest}`;
    return this.httpClient.post<MaintenanceSaveResponse>(url, requestBody);
  }

  getOpeningParams(requestBody: MaintenanceRequest): Observable<OpeningParamsResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.getOpeningParamsRequest}`;
    return this.httpClient.post<OpeningParamsResponse>(url, requestBody);
  }

  saveOpeningParams(requestBody: OpeningParamsSaveRequest): Observable<MaintenanceSaveResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.saveOpeningParamsRequest}`;
    return this.httpClient.post<MaintenanceSaveResponse>(url, requestBody);
  }

  getProposalParamsMocky(): Observable<ProposalParamsResponse>{
    const url = 'https://run.mocky.io/v3/4139ac28-3627-4a16-9f0a-5479b0e77acc';
    return this.httpClient.get<ProposalParamsResponse>(url);
  }

  getProposalParams(requestBody: ProposalParamsRequest): Observable<ProposalParamsResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.getProposalParamsRequest}`;
    return this.httpClient.post<ProposalParamsResponse>(url, requestBody);
  }

  saveProposalParams(requestBody: ProposalParamsSaveRequest): Observable<MaintenanceSaveResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.saveProposalParamsRequest}`;
    return this.httpClient.post<MaintenanceSaveResponse>(url, requestBody);
  }
  deleteProposalParams(requestBody: ProposalParamsDelete){
    const url = `${environment.apiBasePath}${ENDPOINT.deleteProposalParamsRequest}`;
    return this.httpClient.post<ProposalParamsResponse>(url, requestBody);
  }

}
