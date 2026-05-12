import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NewStudyRoutingModule } from './new-study-routing.module';
import { NewStudyComponent } from './new-study.component';
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { MFormFieldModule } from '@mercadona/components/form-field';
import { MInputModule } from '@mercadona/components/input';
import { MRadioButtonModule } from '@mercadona/components/radio-button';
import { MAutocompleteModule } from '@mercadona/components/autocomplete';
import { MCheckboxModule } from '@mercadona/components/checkbox';
import { MSwitchModule } from '@mercadona/components/switch';
import { MTabModule } from '@mercadona/components/tab';
import { MTableModule } from '@mercadona/components/table';
import { MPaginatorModule } from '@mercadona/components/paginator';
import { MSelectModule } from '@mercadona/components/select';
import { MButtonModule } from '@mercadona/components/button';
import { MDialogModule } from '@mercadona/components/dialog';
import { MSnackbarModule } from '@mercadona/components/snackbar';
import { MTooltipModule } from '@mercadona/components/tooltip';
import { MBreadcrumbModule } from '@mercadona/components/breadcrumb';
import { MLinkModule } from '@mercadona/components/link';
import { MBadgeModule } from '@mercadona/components/badge';
import { MChipModule } from '@mercadona/components/chip';
import { MListModule } from '@mercadona/components/list';
import { MAlertModule } from '@mercadona/components/alert';
import { StudySearchComponent } from './components/study-search/study-search.component';
import { CloseNoticeModalComponent } from './modals/close-notice-modal/close-notice-modal.component';
import { ProposalTableComponent } from './components/proposal-table/proposal-table.component';
import { NeedsComponent } from './components/needs/needs.component';
import { ReductionOrderTableComponent } from './components/reduction-order-table/reduction-order-table.component';
import { BasketOrderTableComponent } from './components/basket-order-table/basket-order-table.component';
import { OptimalUseModalComponent } from './modals/optimal-use-modal/optimal-use-modal.component';
import { OptimalUseTableComponent } from './components/optimal-use-table/optimal-use-table.component';
import { MassCalculationModalComponent } from './modals/mass-calculation-modal/mass-calculation-modal.component';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { SendWorksModalComponent } from './modals/send-works-modal/send-works-modal.component';
import { AlertMasivoComponent } from './components/alert-masivo/alert-masivo.component';
import { InfoMasivoComponent } from './modals/info-masivo/info-masivo.component';
@NgModule({
  declarations: [
    NewStudyComponent,
    StudySearchComponent,
    CloseNoticeModalComponent,
    ProposalTableComponent,
    NeedsComponent,
    ReductionOrderTableComponent,
    BasketOrderTableComponent,
    OptimalUseModalComponent,
    OptimalUseTableComponent,
    MassCalculationModalComponent,
    SendWorksModalComponent,
    AlertMasivoComponent,
    InfoMasivoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NewStudyRoutingModule,
    MFormFieldModule,
    MIconModule,
    MInputModule,
    MRadioButtonModule,
    MAutocompleteModule,
    MCheckboxModule,
    MSwitchModule,
    MTabModule,
    MTableModule,
    MPaginatorModule,
    MSelectModule,
    MButtonModule,
    MDialogModule,
    MSnackbarModule,
    MBreadcrumbModule,
    MBadgeModule,
    MChipModule,
    MListModule,
    MLinkModule,
    MTooltipModule,
    MTranslateModule,
    MAlertModule,
    ScrollingModule
  ],
  entryComponents: [CloseNoticeModalComponent]
})
export class NewStudyModule {}
