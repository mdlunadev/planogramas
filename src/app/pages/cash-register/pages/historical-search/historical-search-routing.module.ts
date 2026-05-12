import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistoricalSearchComponent } from './historical-search.component';

const routes: Routes = [{ path: '', component: HistoricalSearchComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistoricalSearchRoutingModule {}
