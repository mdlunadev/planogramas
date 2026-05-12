import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import {
  CalculationRequestParams,
  MassCalculationRequestParams,
  CalculationResponse,
  CalculationInfoRequest,
  CalculationByCenterRequest,
  CalculationByCodeRequest,
  CalculationInfoResponse,
  RecalculationRequestParams,
  RecalculationInfoResponse,
  CalculationForSaveRequest,
  CalculationForSaveResponse,
  CalculationHistoryFilterRequest,
  CalculationHistoryResponse,
  PetitionMasiveResponse,
  DeleteMasivoResponse
} from 'app/api/models/calculation.interface';
import { NeedOptimalUseRequest, NeedOptimalUseSummary } from 'app/api/models/need-data.interface'
import { InputConsultaVentas, OutputConsultaVentas } from 'app/api/models/sales.interface'
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class CalculationService {

  constructor(private httpClient: HttpClient) { }

  postCalculationRequest(selectionParams: CalculationRequestParams): Observable<CalculationResponse> {
  const url = `${environment.apiBasePath}${ENDPOINT.calculationRequest}`;
  return this.httpClient.post(url, selectionParams).pipe(
    map((resp: any) => {
      return resp;
    }));
  }

  postCalculoConsultaVentas(body: InputConsultaVentas): Observable<OutputConsultaVentas> {
    const url = `${environment.apiBasePath}${ENDPOINT.getSalesRequest}`;
    return this.httpClient.post(url, body).pipe(
      map((resp: any) => {
        return resp;
      }));
  }

  postMassCalculationRequest(params: MassCalculationRequestParams): Observable<CalculationResponse> {
    const url = `${environment.apiBasePath}${ENDPOINT.calculationRequest}`;
    return this.httpClient.post<CalculationResponse>(url, params);
  }

  getCalculationInfo(calculationInfo: CalculationInfoRequest): Observable<CalculationInfoResponse> {
    const url = `${environment.apiBasePath}${ENDPOINT.calculationInfoRequest}`;
    return this.httpClient.post<CalculationInfoResponse>(url, calculationInfo);
  }

  getPreviousCalculation(centerCodeParams: CalculationByCenterRequest | CalculationByCodeRequest): Observable<CalculationInfoResponse> {
    const url = `${environment.apiBasePath}${ENDPOINT.previousCalculationRequest}`;
    return this.httpClient.post<CalculationInfoResponse>(url, centerCodeParams);
  }

  getRecalculationInfo(recalculationParams: RecalculationRequestParams): Observable<RecalculationInfoResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.recalculationRequest}`;
    return this.httpClient.post<RecalculationInfoResponse>(url, recalculationParams);
  }

  getOptimalUseDetailMocky(): Observable<NeedOptimalUseSummary>{
    const url = 'https://run.mocky.io/v3/95894b42-3c17-438d-9c57-fd6c1b08778f';
    return this.httpClient.get<NeedOptimalUseSummary>(url);
  }

  getOptimalUseDetail(need: NeedOptimalUseRequest): Observable<NeedOptimalUseSummary> {
    const url = `${environment.apiBasePath}${ENDPOINT.optimalUseInfoRequest}`;
    return this.httpClient.post<NeedOptimalUseSummary>(url, need);
  }

  saveCalculation(calculationRequestParams: CalculationForSaveRequest): Observable<CalculationForSaveResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.saveCalculationRequest}`;
    return this.httpClient.post<CalculationForSaveResponse>(url, calculationRequestParams);
  }

  getHistoricCalculation(calculationFilterParams: CalculationHistoryFilterRequest): Observable<CalculationHistoryResponse>{
    const url = `${environment.apiBasePath}${ENDPOINT.getHistoricalByFilterRequest}`;
    return this.httpClient.post<CalculationHistoryResponse>(url, calculationFilterParams);
  }
  getMasivo(petitionFilterParams: CalculationByCenterRequest): Observable<PetitionMasiveResponse>{
  const url = `${environment.apiBasePath}${ENDPOINT.getMasivePetitionsByFilterRequest}`;
  return this.httpClient.post<PetitionMasiveResponse>(url, petitionFilterParams);

  }
  deleteMasivo(petitionFilterParams: CalculationByCenterRequest){
    const url = `${environment.apiBasePath}${ENDPOINT.deleteMasivePetitionByFilterRequest}`;
    return this.httpClient.post<DeleteMasivoResponse>(url, petitionFilterParams);
  }
}
