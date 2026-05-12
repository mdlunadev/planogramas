import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlanogramComponent } from '@pages/planograms/planogram.component';
import { RouterMenu } from 'app/core/config/router';
import { PlanogramRoleGuard } from 'app/core/guards/planogram-role.guard';
import { PlanogramsModule } from './planograms.module';

const routes: Routes = [
  {
    path: '',
    component: PlanogramComponent,
    children: [
      {
        path: '',
        redirectTo: RouterMenu.PLANOGRAMS_LIST,
        pathMatch: 'full'
      },
      {
        path: RouterMenu.PLANOGRAMS_LIST,
        loadChildren: () =>
          import('./pages/planogram-list/planograms-list-routing.module').then((m) => m.PlanogramsListRoutingModule)
      },
      {
        path: RouterMenu.NEW_PLANOGRAMS,
        loadChildren: () =>
          import('./pages/new-planogram/new-planograms-routing.module').then((m) => m.NewPlanogramsRoutingModule),
        canActivate: [PlanogramRoleGuard]
      },
      {
        path: RouterMenu.WORK_TABLE,
        loadChildren: () => import('./pages/work-table/work-table-routing.module').then((m) => m.WorkTableRoutingModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes), PlanogramsModule],
  exports: [RouterModule]
})
export class PlanogramsRoutingModule {}
