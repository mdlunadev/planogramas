import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { StructuresResponse } from 'app/api/models/structures.interface';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StructuresApiService {

  constructor(private httpClient: HttpClient) { }

  getStructures(): Observable<StructuresResponse> {
    return this.httpClient.get<StructuresResponse>(`${environment.apiBasePath}${ENDPOINT.structures}`)
  }

}
