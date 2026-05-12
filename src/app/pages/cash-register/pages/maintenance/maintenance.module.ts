import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MFormFieldModule } from '@mercadona/components/form-field';
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { MTabModule } from '@mercadona/components/tab';
import { MTableModule } from '@mercadona/components/table';
import { MInputModule } from '@mercadona/components/input';
import { MSelectModule } from '@mercadona/components/select';
import { MButtonModule } from '@mercadona/components/button';
import { MDialogModule } from '@mercadona/components/dialog';
import { MSnackbarModule } from '@mercadona/components/snackbar';
import { MTooltipModule } from '@mercadona/components/tooltip';
import { MaintenanceRoutingModule } from './maintenance-routing.module';
import { MaintenanceComponent } from './maintenance.component';
import { GeneralParamsComponent } from './components/general-params/general-params.component';
import { ReductionParamsComponent } from './components/reduction-params/reduction-params.component';
import { OpeningParamsComponent } from './components/opening-params/opening-params.component';
import { ProposalParamsComponent } from './components/proposal-params/proposal-params.component';
import { EditProposalModalComponent } from './modals/edit-proposal-modal/edit-proposal-modal.component';

@NgModule({
  declarations: [
    MaintenanceComponent,
    GeneralParamsComponent,
    ReductionParamsComponent,
    OpeningParamsComponent,
    ProposalParamsComponent,
    EditProposalModalComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MFormFieldModule,
    MTranslateModule,
    MIconModule,
    MTabModule,
    MTableModule,
    MInputModule,
    MSelectModule,
    MButtonModule,
    MDialogModule,
    MSnackbarModule,
    MTooltipModule,
    MaintenanceRoutingModule
  ]
})
export class MaintenanceModule {}
