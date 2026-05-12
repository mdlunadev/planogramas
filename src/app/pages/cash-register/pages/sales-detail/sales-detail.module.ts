import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SalesDetailRoutingModule } from './sales-detail-routing.module';
import { SalesDetailComponent } from './sales-detail.component';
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
import { MChartModule } from '@mercadona/components/chart';
import { SalesDetailSearchComponent } from './components/sales-detail-search/sales-detail-search.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [SalesDetailComponent, SalesDetailSearchComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SalesDetailRoutingModule,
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
    MLinkModule,
    MTooltipModule,
    HttpClientModule,
    MTranslateModule,
    MChartModule
  ],
  entryComponents: []
})
export class SalesDetailModule {}
