import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollingModule } from '@angular/cdk/scrolling';

import { HistoricalSearchRoutingModule } from './historical-search-routing.module';
import { HistoricalSearchComponent } from './historical-search.component';

import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { MTooltipModule } from '@mercadona/components/tooltip';
import { MChipModule } from '@mercadona/components/chip';
import { MButtonModule } from '@mercadona/components/button';
import { MFormFieldModule } from '@mercadona/components/form-field';
import { MInputModule } from '@mercadona/components/input';
import { MSelectModule } from '@mercadona/components/select';
import { MTableModule } from '@mercadona/components/table';
import { MSnackbarModule } from '@mercadona/components/snackbar';
import { MDatepickerModule } from '@mercadona/components/datepicker';

import { HistoricalFilterFormComponent } from './components/historical-filter-form/historical-filter-form.component';
import { HistoricalTableComponent } from './components/historical-table/historical-table.component';

@NgModule({
  declarations: [HistoricalSearchComponent, HistoricalFilterFormComponent, HistoricalTableComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ScrollingModule,
    HistoricalSearchRoutingModule,
    MTranslateModule,
    MIconModule,
    MTooltipModule,
    MChipModule,
    MButtonModule,
    MFormFieldModule,
    MInputModule,
    MSelectModule,
    MTableModule,
    MSnackbarModule,
    MDatepickerModule
  ]
})
export class HistoricalSearchModule {}
