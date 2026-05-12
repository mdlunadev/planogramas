import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MHeaderModule } from '@mercadona/components/header';
import { MTranslateModule } from '@mercadona/core/translate';
import { CashRegisterRoutingModule } from './cash-register-routing.module';
import { CashRegisterComponent } from './cash-register.component';
import { CashRegisterHeaderComponent } from './components/cash-register-header/cash-register-header.component';
import { MBreadcrumbModule } from '@mercadona/components/breadcrumb';
import { MButtonModule } from '@mercadona/components/button';

@NgModule({
  declarations: [CashRegisterComponent, CashRegisterHeaderComponent],
  imports: [CommonModule, CashRegisterRoutingModule, MHeaderModule, MTranslateModule, MBreadcrumbModule, MButtonModule]
})
export class CashRegisterModule {}
