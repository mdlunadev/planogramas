import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environment';
import { ProductDetailRequest, ProductDetailResponse, ProductImgIdResponse, ProductImgResponse, ProductsRequest, ProductsResponse } from 'app/api/models';
import { ENDPOINT } from 'app/core/config/endpoints';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  constructor(private httpClient: HttpClient) { }

  getScrew(bodyParams: ProductsRequest): Observable<ProductsResponse> {
    return this.httpClient.post<ProductsResponse>(
      `${environment.apiBasePath}${ENDPOINT.products}`, bodyParams
    );
  }

  getScrewDetail(bodyParams: ProductDetailRequest): Observable<ProductDetailResponse> {
    return this.httpClient.post<ProductDetailResponse>(
      `${environment.apiBasePath}${ENDPOINT.productDetail}`, bodyParams
    );
  }

  getScrewListByIds(productsCodes: number[], productsRequest: ProductsRequest): Observable<ProductsResponse> {
    return this.httpClient.post<ProductsResponse>(
      `${environment.apiBasePath}${ENDPOINT.productsByIds}`, { codigos: productsCodes, ...productsRequest }
    );
  }

  getImagenIdUcml(productId: number): Observable<ProductImgIdResponse> {
    return this.httpClient.get<ProductImgIdResponse>(
      `${environment.apiImagesBasePath}${ENDPOINT.productImagesUcml}?locale=es-ES&productId=${productId}`

    );
  }
  getImagenUcml(imageSize: string, id: string): Observable<ProductImgResponse> {
    return this.httpClient.get<ProductImgResponse>(
      `${environment.apiImagesBasePath}${ENDPOINT.productImagesUcml}/file/${imageSize}/${id}`
    );
  }

  getImagenId(id: number): Observable<ProductImgResponse> {
    return this.httpClient.get<ProductImgResponse>(
      `${environment.apiBasePath}${ENDPOINT.productImages}/${id}`
    );
  }
}
