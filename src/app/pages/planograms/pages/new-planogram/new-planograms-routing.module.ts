import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RouterMenu } from 'app/core/config/router';
import { NewPlanogramStepperComponent } from './components/new-planogram-stepper/new-planogram-stepper.component';
import { NewPlanogramComponent } from './components/new-planogram/new-planogram.component';
import { NewPlanogramsModule } from './new-planograms.module';

const routes: Routes = [
  {
    path: '',
    redirectTo: RouterMenu.NEW_PLANOGRAMS_ADD_INFO,
    pathMatch: 'full'
  },
  { path: RouterMenu.NEW_PLANOGRAMS_ADD_INFO, component: NewPlanogramStepperComponent },
  { path: RouterMenu.NEW_PLANOGRAMS_CREATE, component: NewPlanogramComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes), NewPlanogramsModule],
  exports: [RouterModule]
})
export class NewPlanogramsRoutingModule {}
