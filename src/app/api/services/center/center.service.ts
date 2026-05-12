import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { CenterRequestParams, CenterSummaryResponse } from 'app/api/models/center.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CenterService {

  constructor(private httpClient: HttpClient) { }

  getCenterInfo(centerParams: CenterRequestParams): Observable<CenterSummaryResponse> {
    const url = `${environment.apiBasePath}${ENDPOINT.centerInfo}`;
    return this.httpClient.post<CenterSummaryResponse>(url, centerParams);
  }

  //https://apdo05.itg.mercadona.com/cet/rest/cet/bo/ambitos/centros/consultarCentros

}
