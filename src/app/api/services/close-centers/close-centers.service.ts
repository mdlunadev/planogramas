import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { CloseCenterRequest, CloseCenterSummaryResponse} from 'app/api/models/close-center.interface'
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CloseCentersService {

  constructor(private httpClient: HttpClient) { }

  getCloseCentersMocky(): Observable<CloseCenterSummaryResponse> {
    const url = 'https://run.mocky.io/v3/8ccdda33-fb6a-45be-a245-2920791dc9a7';
    return this.httpClient.get<CloseCenterSummaryResponse>(url);
  }

  getCloseCenters(requestParams: CloseCenterRequest): Observable<CloseCenterSummaryResponse> {
    const url = `${environment.apiBasePath}${ENDPOINT.closeCentersRequest}`;
    return this.httpClient.post<CloseCenterSummaryResponse>(url, requestParams);
  }

}
