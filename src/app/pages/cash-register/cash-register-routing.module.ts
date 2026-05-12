import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CashRegisterComponent } from './cash-register.component';
import { RouterMenu } from 'app/core/config/router';
// import { CashRegisterModule } from './cash-register.module';

const routes: Routes = [
  {
    path: '',
    component: CashRegisterComponent,
    data: { breadcrumb: 'cajas.breadcrumb.home' },
    children: [
      {
        path: '',
        redirectTo: RouterMenu.HISTORICAL_SEARCH,
        pathMatch: 'full'
      },
      {
        path: RouterMenu.NEW_STUDY,
        loadChildren: () => import('./pages/new-study/new-study.module').then((m) => m.NewStudyModule),
        data: { breadcrumb: 'cajas.breadcrumb.study' }
      },
      {
        path: RouterMenu.HISTORICAL_SEARCH,
        loadChildren: () =>
          import('./pages/historical-search/historical-search.module').then((m) => m.HistoricalSearchModule),
        data: { breadcrumb: 'cajas.breadcrumb.cash_register_calculator' }
      },
      {
        path: RouterMenu.SALES_DETAIL,
        loadChildren: () => import('./pages/sales-detail/sales-detail.module').then((m) => m.SalesDetailModule),
        data: { breadcrumb: 'cajas.breadcrumb.sales_detail' }
      },
      {
        path: RouterMenu.MAINTENANCE,
        loadChildren: () => import('./pages/maintenance/maintenance.module').then((m) => m.MaintenanceModule),
        data: { breadcrumb: 'cajas.breadcrumb.maintenance' }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CashRegisterRoutingModule {}
