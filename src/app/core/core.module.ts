import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LOCALE_ID, NgModule, Optional, SkipSelf } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MContextMenuModule } from '@mercadona/components/context-menu';
import { MHeaderModule } from '@mercadona/components/header';
import { MInputModule } from '@mercadona/components/input';
import { MMenuModule } from '@mercadona/components/menu';
import { MSpinnerModule } from '@mercadona/components/spinner';
import { MTranslateModule } from '@mercadona/core/translate';
import { MIconModule } from '@mercadona/icons';
import { HeaderComponent } from './components/header/header.component';
import { LoadingComponent } from './components/loading/loading.component';
import { HeaderInterceptor } from './interceptor/header.interceptor';
import { LoadingInterceptor } from './interceptor/loading.interceptor';
// import { MocksInterceptor } from './interceptor/mocks.interceptor';

const MERCADONA_MODULES = [
  MSpinnerModule,
  MTranslateModule,
  MIconModule,
  MInputModule,
  MMenuModule,
  MHeaderModule,
  MContextMenuModule
];
const COMPONENTS = [HeaderComponent, LoadingComponent];
const MODULES = [CommonModule, RouterModule];
const PROVIDERS = [
  { provide: LOCALE_ID, useValue: 'es-ES' },
  { provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true },
  { provide: HTTP_INTERCEPTORS, useClass: HeaderInterceptor, multi: true }
  // { provide: HTTP_INTERCEPTORS, useClass: MocksInterceptor, multi: true }
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [...MODULES, ...MERCADONA_MODULES],
  exports: [...COMPONENTS],
  providers: [...PROVIDERS]
})
export class CoreModule {
  constructor(
    @Optional()
    @SkipSelf()
    parentModule: CoreModule
  ) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only.');
    }
  }
}
