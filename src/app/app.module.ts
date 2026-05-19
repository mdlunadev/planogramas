import { HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ServiceWorkerModule } from '@angular/service-worker';
import { APP_CONFIG } from '@constants';
import { environment } from '@environment';
import { MErrorHandlerModule } from '@mercadona/core-ui/error-handler';
import { MPageErrorModule } from '@mercadona/core-ui/page-error';
import { MPageNotFoundModule } from '@mercadona/core-ui/page-not-found';
import { MAuthTokenModule } from '@mercadona/core/auth-token';
import { MLoggerModule } from '@mercadona/core/logger';
import { MPlatformModule } from '@mercadona/core/platform';
import { MTranslateModule } from '@mercadona/core/translate';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UnauthorizedComponent } from './core/components/unauthorized/unauthorized.component';
import { CoreModule } from './core/core.module';
import { PlanogramLocalDataService } from './core/service/planogram-local-data.service';
import { appReducers } from './core/store/app.reducer';
import { PlanogramService } from './pages/planograms/service/planogram.service';

const initializeLocalPlanograms =
  (planogramService: PlanogramService, planogramLocalDataService: PlanogramLocalDataService) => () =>
    Promise.all([
      planogramLocalDataService.ensureLocalDataSeeded(),
      planogramService.ensureLocalPlanogramsSeeded()
    ]).then(() => undefined);
@NgModule({
  declarations: [AppComponent, UnauthorizedComponent],
  imports: [
    AppRoutingModule,
    BrowserAnimationsModule,
    CoreModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MErrorHandlerModule.forRoot(),
    MTranslateModule.forRoot(APP_CONFIG.language),
    MLoggerModule.forRoot({
      logLevel: environment.logLevel
    }),
    MPlatformModule.forRoot({
      appName: APP_CONFIG.appName,
      environment: environment.env
    }),
    MPageNotFoundModule,
    MPageErrorModule.forRoot(),
    // Deshabilitado temporalmente para builds locales/CI sin autenticación real.
    MAuthTokenModule.forRoot({
      authOnAppStart: false,
      clientId: environment.configToken.clientId,
      stsServer: environment.configToken.stsServer,
      resource: environment.configToken.resource,
      scope: environment.configToken.scope,
      restServices: [environment.restServiceImages, environment.restService]
    }),
    StoreModule.forRoot(appReducers),
    StoreDevtoolsModule.instrument({
      maxAge: 25, // Retains last 25 states
      logOnly: environment.production, // Restrict extension to log-only mode
      autoPause: true // Pauses recording actions and state changes when the extension window is not open
    }),
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: true,
      // Registramos el service worker tan pronto como la aplicación esté estable o a los 30 segundos, lo que ocurra antes
      registrationStrategy: 'registerWhenStable:30000'
    })
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initializeLocalPlanograms,
      deps: [PlanogramService, PlanogramLocalDataService],
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
