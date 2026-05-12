import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MHeaderModule } from '@mercadona/components/header';
import { MMenuModule } from '@mercadona/components/menu';
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { PlanogramsHeaderComponent } from './components/planograms-header/planograms-header.component';
import { PlanogramComponent } from './planogram.component';

const MERCADONA_MODULES = [MTranslateModule, MIconModule, MMenuModule, MHeaderModule];
const COMPONENTS = [PlanogramsHeaderComponent, PlanogramComponent];
const MODULES = [CommonModule, RouterModule];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES, ...MERCADONA_MODULES]
})
export class PlanogramsModule {}
