import { MLoggerLevel } from '@mercadona/core/logger';
import { MPlatformEnvironment } from '@mercadona/core/platform';
import { MEnviroment } from '@mercadona/core/utils/environment';

/**
 * ITG environment variables
 */
const localEnvironment = {
  production: false,
  logLevel: MLoggerLevel.TRACE,
  configToken: {
    clientId: '9ce90320-0828-458b-9452-b577dea39d38',
    stsServer: 'https://fed.itgmercadona.com/adfs',
    resource: '/mercadonafront/audience/cetp/',
    scope: ['openid']
  },
  restServiceImages: {
    url: '/ucmwl-bucmdm/restful/product/product-images/v1/',
    scope: ['openid'],
    resource: 'https://api.itg.mercadona.com:8443/restful/product/product-images/v1/'
  },
  restService: {
    url: '',
    scope: ['openid'],
    resource: 'audience://mercadonaapis/apps/cets/v1/'
  },
  apiBasePath: 'api-itg-base-path',
  apiImagesBasePath: 'api-images-itg-base-path',
  env: 'itg' as MPlatformEnvironment
};

const envInstance = new MEnviroment('cetp', localEnvironment);

export const environment = envInstance.environment;
