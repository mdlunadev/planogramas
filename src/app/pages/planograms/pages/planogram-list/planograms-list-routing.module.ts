import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlanogramListComponent } from './components/planogram-list/planogram-list.component';
import { PlanogramsListModule } from './planograms-list.module';

const routes: Routes = [{ path: '', component: PlanogramListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes), PlanogramsListModule],
  exports: [RouterModule]
})
export class PlanogramsListRoutingModule {}
