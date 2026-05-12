import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NgModule } from '@angular/core';
import { APP_CONFIG } from '@constants';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { MLoggerService } from '@mercadona/core/logger';
import { MTranslateModule, MTranslateService } from '@mercadona/core/translate';
import { TranslocoModule, TranslocoService } from '@ngneat/transloco';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { MAuthTokenServiceStub } from './stub-mauthtoken-serviece';
import { MLoggerServiceStub } from './stub-mlogger-service';

const IMPORTS = [HttpClientTestingModule, TranslocoModule, MTranslateModule.forRoot(APP_CONFIG.language)];
const PROVIDERS = [
  {
    provide: MLoggerService,
    useClass: MLoggerServiceStub
  },
  {
    provide: MAuthTokenService,
    useClass: MAuthTokenServiceStub
  },
  TranslocoService,
  MTranslateService,
  AuthenticationService,
  {
    provide: MAuthTokenService,
    useClass: MAuthTokenServiceStub
  }
];

@NgModule({
  declarations: [],
  imports: [...IMPORTS],
  providers: [...PROVIDERS]
})
export class CommonTestingModule {}
