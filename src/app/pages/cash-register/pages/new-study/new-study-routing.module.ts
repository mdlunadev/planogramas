import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewStudyComponent } from './new-study.component';

const routes: Routes = [
  {
    path: '',
    component: NewStudyComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NewStudyRoutingModule {}
