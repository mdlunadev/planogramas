import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthenticationService } from '../service/auth/autentication.service';

@Injectable()
export class HeaderInterceptor implements HttpInterceptor {
  locale = 'es_ES';
  codUsuario = '';

  constructor(private router: Router, private authService: AuthenticationService) {
    this.authService.userAndEmail$.subscribe((userAndEmail) => {
      if (userAndEmail) {
        this.codUsuario = userAndEmail.username.includes('\\')
          ? userAndEmail.username.split('\\')[1]
          : userAndEmail.username;
      }
    });
  }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const canSetHeader = Boolean(request.url.includes('/cets/restful/'));
    if (canSetHeader) {
      request = request.clone({
        headers: request.headers.append('locale', this.locale).append('codUsuario', this.codUsuario)
      });
    }

    return next.handle(request);
  }
}
