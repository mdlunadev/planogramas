import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { ENDPOINT } from '../config/endpoints';
import { LoadingService } from '../service/loading/loading.service';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  constructor(private loadingService: LoadingService) {}

  // eslint-disable-next-line complexity
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let canShowLoader = Boolean(request.url.includes('/cets/restful/'));
    if (
      request.url.endsWith('/calculo/consulta') ||
      // request.url.includes(ENDPOINT.planogramRackSummary) ||
      // request.url.includes(ENDPOINT.products) ||
      request.url.includes(ENDPOINT.productImages)
    ) {
      canShowLoader = false;
    }

    if (canShowLoader) {
      this.loadingService.show();
    }

    return next.handle(request).pipe(
      catchError((error) => {
        this.loadingService.hide();
        return throwError(error);
      }),
      finalize(() => {
        if (canShowLoader) {
          this.loadingService.hide();
        }
      })
    );
  }
}
