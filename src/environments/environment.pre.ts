import { MLoggerLevel } from '@mercadona/core/logger';
import { MPlatformEnvironment } from '@mercadona/core/platform';
import { MEnviroment } from '@mercadona/core/utils/environment';

/**
 * PRE environment variables
 */
const localEnvironment = {
  production: false,
  logLevel: MLoggerLevel.TRACE,
  configToken: {
    clientId: 'f3f9f67c-e813-45ef-80c1-6e8915c5a6b3',
    stsServer: 'https://fed.premercadona.com/adfs',
    resource: '/mercadonafront/audience/cetp/',
    scope: ['openid']
  },
  restServiceImages: {
    url: '/ucmwl-bucmdm/restful/product/product-images/v1/',
    scope: ['openid'],
    resource: 'https://preapi.mercadona.com:8443/restful/product/product-images/v1/'
  },
  restService: {
    url: '',
    scope: ['openid'],
    resource: 'audience://mercadonaapis/apps/cets/v1/'
  },
  apiBasePath: 'api-pre-base-path',
  apiImagesBasePath: 'api-images-pre-base-path',
  env: 'pre' as MPlatformEnvironment
};

const envInstance = new MEnviroment('cetp', localEnvironment);

export const environment = envInstance.environment;
