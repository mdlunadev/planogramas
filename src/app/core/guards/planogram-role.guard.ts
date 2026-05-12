import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { PlanogramRoleEnum } from '@pages/planograms/config/planogram-role';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RouterMenu } from '../config/router';
import { AuthenticationService } from '../service/auth/autentication.service';

@Injectable({
  providedIn: 'root'
})
export class PlanogramRoleGuard implements CanActivate {
  constructor(private authService: AuthenticationService, private router: Router) {}
  canActivate(): Observable<boolean | UrlTree> {
    return this.authService.role$.pipe(
      map((val) => (val !== PlanogramRoleEnum.READER ? true : this.router.parseUrl(RouterMenu.PLANOGRAMS)))
    );
  }
}
