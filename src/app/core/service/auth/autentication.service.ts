import { Injectable, isDevMode } from '@angular/core';
import { environment } from '@environment';
import { MAuthTokenService, MAuthTokenUser, MToken } from '@mercadona/core/auth-token';
import { OperationGroup, PlanogramRoleEnum } from '@pages/planograms/config/planogram-role';
import { BehaviorSubject, ReplaySubject } from 'rxjs';
interface IRolePermissions {
  role: PlanogramRoleEnum;
  priority: number;
}
@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private isAuthenticatedSource = false;
  private hasPersmissonSource = false;
  private userSource = new BehaviorSubject<MAuthTokenUser | null>(null);
  private tokenSource = new BehaviorSubject<MToken | null>(null);
  private localeSource = new BehaviorSubject<string>('es_ES');
  private roleSource = new ReplaySubject<string>(1);
  private readonly operationGroupRolesMap = this.buildOperationGroupsMap();
  get isAuthenticated() {
    return this.isAuthenticatedSource;
  }
  get hasPersmissonPlanograms() {
    return this.hasPersmissonSource;
  }
  get userAndEmail$() {
    return this.userSource.asObservable();
  }
  get token$() {
    return this.tokenSource.asObservable();
  }
  get locale$() {
    return this.localeSource.asObservable();
  }
  get role$() {
    return this.roleSource.asObservable();
  }
  constructor(private authTokenService: MAuthTokenService) {
    this.isAuthenticatedFn();
  }

  // profile with higher priority will have a higher number
  private buildOperationGroupsMap(): Map<OperationGroup, IRolePermissions> {
    const map = new Map<OperationGroup, IRolePermissions>();
    map.set(OperationGroup.CETP_GESTOR_PLANOGRAMAS, { role: PlanogramRoleEnum.MANAGER, priority: 3 });
    map.set(OperationGroup.CETP_EJECUTOR_PLANOGRAMAS, { role: PlanogramRoleEnum.EXECUTOR, priority: 2 });
    map.set(OperationGroup.CETP_LECTOR_PLANOGRAMAS, { role: PlanogramRoleEnum.READER, priority: 1 });
    return map;
  }

  private isAuthenticatedFn = () => {
    // En modo desarrollo, establecemos directamente el rol sin autenticación
    if (isDevMode()) {
      this.isAuthenticatedSource = true;
      this.hasPersmissonSource = true;
      this.roleSource.next(PlanogramRoleEnum.MANAGER);
      return;
    }

    this.authTokenService.isAuthenticated$.subscribe((isAuthenticated) => {
      if (isAuthenticated) {
        this.isAuthenticatedSource = isAuthenticated;
        this.hasPersmissonSource = this.getPermissions();
        this.getUser();
        this.getToken();
      }
    });
  };

  private getUser = () => {
    this.authTokenService.user$.subscribe((user) => {
      this.userSource.next(user);
    });
  };

  private getToken = () => {
    this.authTokenService.getToken(environment.configToken.resource).subscribe((token) => {
      this.tokenSource.next(token);
      this.localeSource.next((token.accessTokenDecoded?.effective as string) || 'es_ES');
    });
  };

  private getPermissions = (): boolean => {
    //TODO: DESCOMENTAR CUANDO LOS USURIOS TENGAN GO
    // let hasPermission = false;
    // let role = PlanogramRoleEnum.NOT_ALLOWED;
    // const permissionsList: string[] = this.authTokenService.getPermissions();
    // let priority = -1;
    // permissionsList?.forEach((permission) => {
    //   const opGroup = this.operationGroupRolesMap.get(permission as OperationGroup);
    //   if (opGroup && opGroup.priority > priority) {
    //     priority = opGroup.priority;
    //     role = opGroup.role;
    //     hasPermission = true;
    //   }
    // });
    // this.roleSource.next(role);
    // return hasPermission;

    //TODO: ELIMINRA CUANDO LOS USURIOS TENGAN GO
    this.roleSource.next(PlanogramRoleEnum.MANAGER);
    return true;
  };

  logoout = () => {
    this.authTokenService.logout();
    window.location.reload();
  };
}
