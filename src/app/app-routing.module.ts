import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { MPageNotFoundComponent } from '@mercadona/core-ui/page-not-found';
import { UnauthorizedComponent } from './core/components/unauthorized/unauthorized.component';
import { RouterMenu } from './core/config/router';
import { PlanogramPermissionsGuard } from './core/guards/planogram-permissions.guard';

// IMPORTANT: Do not use the "error" route as it will be overwritten by the Core module. More info:
// https://mus.mercadona.com/39eafa15b/p/014302-page-error/b/44f1f3

const routes: Routes = [
  {
    path: '',
    redirectTo: RouterMenu.PLANOGRAMS,
    pathMatch: 'full'
  },
  {
    path: RouterMenu.PLANOGRAMS,
    loadChildren: () => import('./pages/planograms/planograms-routing.module').then((m) => m.PlanogramsRoutingModule),
    // TODO CARLOS UNCOMMENT WHEN ROLES IMPLEMENTATION IS FINISHED
    canActivate: []
  },
  {
    path: RouterMenu.CASH_REGISTER,
    loadChildren: () => import('./pages/cash-register/cash-regisnvter.module').then((m) => m.CashRegisterModule),
    data: { breadcrumb: 'cajas.breadcrumb.home' }
  },
  {
    path: RouterMenu.UNAUTHORIZED,
    component: UnauthorizedComponent
  },
  {
    path: '**',
    component: MPageNotFoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
