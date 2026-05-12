import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { PlanogramRoleEnum } from '@pages/planograms/config/planogram-role';
import { Observable } from 'rxjs';
// import { filter, map, tap } from 'rxjs/operators';
import { map } from 'rxjs/operators';
import { RouterMenu } from '../config/router';
import { AuthenticationService } from '../service/auth/autentication.service';

@Injectable({
  providedIn: 'root'
})
export class PlanogramPermissionsGuard implements CanActivate {
  constructor(private authService: AuthenticationService, private router: Router) {}
  canActivate(): Observable<boolean | UrlTree> {
    return this.authService.role$.pipe(
      map((val) => (val !== PlanogramRoleEnum.NOT_ALLOWED ? true : this.router.parseUrl(RouterMenu.UNAUTHORIZED)))
    );
  }
}
