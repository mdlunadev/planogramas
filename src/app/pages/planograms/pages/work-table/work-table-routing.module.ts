import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WorkFilterComponent } from './components/work-filter/work-filter.component';
import { WorkTableModule } from './work-table-module';

/*
const MECADONA_MODULES = [
];
*/

const routes: Routes = [{ path: '', component: WorkFilterComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes), WorkTableModule],
  exports: [RouterModule]
})
export class WorkTableRoutingModule {}
