import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// STARTS MERCADONA COMPONENTS IMPORTS
import { MAccordionModule } from '@mercadona/components/accordion';
import { MAutocompleteModule } from '@mercadona/components/autocomplete';
import { MButtonModule } from '@mercadona/components/button';
import { MCardModule } from '@mercadona/components/card';
import { MCheckboxModule } from '@mercadona/components/checkbox';
import { MChipModule } from '@mercadona/components/chip';
import { MColorpickerModule } from '@mercadona/components/colorpicker';
import { MContextMenuModule } from '@mercadona/components/context-menu';
import { MDialogModule } from '@mercadona/components/dialog';
import { MFormFieldModule } from '@mercadona/components/form-field';
import { MInputModule } from '@mercadona/components/input';
import { MLinkModule } from '@mercadona/components/link';
import { MListModule } from '@mercadona/components/list';
import { MMapModule } from '@mercadona/components/map';
import { MMenuModule } from '@mercadona/components/menu';
import { MPaginatorModule } from '@mercadona/components/paginator';
import { MRadioButtonModule } from '@mercadona/components/radio-button';
import { MSelectModule } from '@mercadona/components/select';
import { MSortModule } from '@mercadona/components/sort';
import { MStepperModule } from '@mercadona/components/stepper';
import { MSwitchModule } from '@mercadona/components/switch';
import { MTabModule } from '@mercadona/components/tab';
import { MTableModule } from '@mercadona/components/table';
// ENDS MERCADONA COMPONENTS IMPORTS
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { DragDropComponent } from '@pages/planograms/components/drag-drop/drag-drop.component';
import { DragDropService } from '@pages/planograms/components/drag-drop/drag-drop.service';
import { ChangeProductCodePipe } from '@pages/planograms/pipes/change-product-code/change-products-code.pipe';
import { FilterProductPalettePipe } from '@pages/planograms/pipes/filter-products/filter-products-palette.pipe';
import { FilterSearchModule } from '@pages/planograms/pipes/filter-search/filter-search.module';
import { ImgBase64Pipe } from '@pages/planograms/pipes/img-base64/img-base64.pipe';
import { SomeSupportElementsPipe } from '@pages/planograms/pipes/some-support-elements';
import { ChipsBoxComponent } from './components/new-planogram-geographies/components/chips-box/chips-box.component';
import { GeographicScopeListComponent } from './components/new-planogram-geographies/components/geography-selection-modal/components/geographic-scope-list/geographic-scope-list.component';
import { GeographySelectionModalComponent } from './components/new-planogram-geographies/components/geography-selection-modal/geography-selection-modal.component';
import { NewPlanogramGeographiesComponent } from './components/new-planogram-geographies/new-planogram-geographies.component';
import { NewPlanogramHeaderComponent } from './components/new-planogram-header/new-planogram-header.component';
import { NewPlanogramIslandComponent } from './components/new-planogram-island/new-planogram-island.component';
import { NewPlanogramMenuComponent } from './components/new-planogram-menu/new-planogram-menu.component';
import { NewPlanogramProductslistComponent } from './components/new-planogram-productslist/new-planogram-productslist.component';
import { NewPlanogramShelveslistComponent } from './components/new-planogram-shelveslist/new-planogram-shelveslist.component';
import { NewPlanogramStepperComponent } from './components/new-planogram-stepper/new-planogram-stepper.component';
import { NewPlanogramSuitsComponent } from './components/new-planogram-suits/new-planogram-suits.component';
import { CommentsComponent } from './components/new-planogram/components/comments/comments.component';
import { HorizontalSeparatorComponent } from './components/new-planogram/components/horizontal-separator/horizontal-separator.component';
import { ModalProductItemDetailComponent } from './components/new-planogram/components/modal-product-item-detail/modal-product-item-detail.component';
import { ModuleConfigurationComponent } from './components/new-planogram/components/module-configuration/module-configuration.component';
import { ModuleFooterIslaComponent } from './components/new-planogram/components/module-footer-isla/module-footer-isla.component';
import { ModuleFooterComponent } from './components/new-planogram/components/module-footer/module-footer.component';
import { ModuleHeaderComponent } from './components/new-planogram/components/module-header/module-header.component';
import { PlaceholderComponent } from './components/new-planogram/components/placeholder/placeholder.component';
import { ProductItemComponent } from './components/new-planogram/components/product-item/product-item.component';
import { ProductStatusComponent } from './components/new-planogram/components/product-status/product-status.component';
import { RackPaginatorComponent } from './components/new-planogram/components/rack-paginator/rack-paginator.component';
import { SupportConfigurationComponent } from './components/new-planogram/components/support-configuration/support-configuration.component';
import { SupportHeaderIslaComponent } from './components/new-planogram/components/support-header-isla/support-header-isla.component';
import { SupportHeaderComponent } from './components/new-planogram/components/support-header/support-header.component';
import { NewPlanogramComponent } from './components/new-planogram/new-planogram.component';

const MECADONA_MODULES = [
  MAutocompleteModule,
  MButtonModule,
  MCardModule,
  MCheckboxModule,
  MContextMenuModule,
  MChipModule,
  MLinkModule,
  MDialogModule,
  MFormFieldModule,
  MIconModule,
  MInputModule,
  MTabModule,
  MSortModule,
  MRadioButtonModule,
  MListModule,
  MMapModule,
  MTableModule,
  MMenuModule,
  MPaginatorModule,
  MRadioButtonModule,
  MSelectModule,
  MStepperModule,
  MSwitchModule,
  MTranslateModule,
  MAccordionModule,
  MColorpickerModule
];

@NgModule({
  declarations: [
    NewPlanogramComponent,
    NewPlanogramProductslistComponent,
    NewPlanogramShelveslistComponent,
    NewPlanogramMenuComponent,
    NewPlanogramStepperComponent,
    GeographySelectionModalComponent,
    NewPlanogramSuitsComponent,
    NewPlanogramGeographiesComponent,
    ChipsBoxComponent,
    GeographicScopeListComponent,
    RackPaginatorComponent,
    ProductItemComponent,
    CommentsComponent,
    DragDropComponent,
    ModuleHeaderComponent,
    ModuleConfigurationComponent,
    PlaceholderComponent,
    ModuleFooterComponent,
    SupportConfigurationComponent,
    SupportHeaderComponent,
    ImgBase64Pipe,
    FilterProductPalettePipe,
    ProductStatusComponent,
    SomeSupportElementsPipe,
    ChangeProductCodePipe,
    ModalProductItemDetailComponent,
    NewPlanogramHeaderComponent,
    NewPlanogramIslandComponent,
    SupportHeaderIslaComponent,
    ModuleFooterIslaComponent,
    HorizontalSeparatorComponent
  ],
  providers: [DragDropService],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ...MECADONA_MODULES, DragDropModule, FilterSearchModule]
})
export class NewPlanogramsModule {}
