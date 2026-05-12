import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MButtonModule } from '@mercadona/components/button';
import { MDatepickerModule } from '@mercadona/components/datepicker';
import { MFormFieldModule } from '@mercadona/components/form-field';
import { MMenuModule } from '@mercadona/components/menu';
import { MSelectModule } from '@mercadona/components/select';
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { WorkFilterComponent } from './components/work-filter/work-filter.component';

const MECADONA_MODULES = [
  MButtonModule,
  MMenuModule,
  MTranslateModule,
  MFormFieldModule,
  MSelectModule,
  MIconModule,
  MDatepickerModule
];

@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ...MECADONA_MODULES],
  declarations: [WorkFilterComponent]
})
export class WorkTableModule {}
