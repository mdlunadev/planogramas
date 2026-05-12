import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MButtonModule } from '@mercadona/components/button';
import { MButtonToggleModule } from '@mercadona/components/button-toggle';
import { MCardModule } from '@mercadona/components/card';
import { MCheckboxModule } from '@mercadona/components/checkbox';
import { MChipModule } from '@mercadona/components/chip';
import { MContextMenuModule } from '@mercadona/components/context-menu';
import { MDialogModule } from '@mercadona/components/dialog';
import { MFormFieldModule } from '@mercadona/components/form-field';
import { MMenuModule } from '@mercadona/components/menu';
import { MPaginatorModule } from '@mercadona/components/paginator';
import { MSelectModule } from '@mercadona/components/select';
import { MSnackbarModule } from '@mercadona/components/snackbar';
import { MSortModule } from '@mercadona/components/sort';
import { MTableModule } from '@mercadona/components/table';
import { MTooltipModule } from '@mercadona/components/tooltip';
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { FormatPlanogramNamePipe } from '@pages/planograms/pipes/format-families-name.pipe';
import { PlanogramChipsStatesComponent } from './components/planogram-chips-states/planogram-chips-states.component';
import { PlanogramListComponent } from './components/planogram-list/planogram-list.component';
import { PlanogramMenuComponent } from './components/planogram-menu/planogram-menu.component';
import { PlanogramShelvingComponent } from './components/planogram-shelving/planogram-shelving.component';
import { PlanogramTableComponent } from './components/planogram-table/planogram-table.component';
import { PlanogramVersionModalComponent } from './components/planogram-version-modal/planogram-version-modal.component';

const MECADONA_MODULES = [
  MButtonModule,
  MCardModule,
  MCheckboxModule,
  MDialogModule,
  MFormFieldModule,
  MIconModule,
  MContextMenuModule,
  MPaginatorModule,
  MSelectModule,
  MSortModule,
  MTableModule,
  MTranslateModule,
  MTooltipModule,
  MMenuModule,
  MChipModule,
  MSnackbarModule,
  MButtonToggleModule
];
@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ...MECADONA_MODULES],
  declarations: [
    PlanogramTableComponent,
    PlanogramMenuComponent,
    PlanogramListComponent,
    PlanogramShelvingComponent,
    PlanogramMenuComponent,
    PlanogramVersionModalComponent,
    PlanogramChipsStatesComponent,
    FormatPlanogramNamePipe
  ]
})
export class PlanogramsListModule {}
