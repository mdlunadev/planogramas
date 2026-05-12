import { MLoggerLevel } from '@mercadona/core/logger';
import { MPlatformEnvironment } from '@mercadona/core/platform';
import { MEnviroment } from '@mercadona/core/utils/environment';

/**
 * Define here local environment variables
 */
const localEnvironment = {
  production: false,
  logLevel: MLoggerLevel.TRACE,
  configToken: {
    clientId: '86b871e7-d62a-4f05-8457-7de0cf6f3f1b',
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
  apiBasePath: 'api-dev-base-path',
  apiImagesBasePath: 'api-images-dev-base-path',
  env: 'local' as MPlatformEnvironment
};

const envInstance = new MEnviroment('cetp', localEnvironment);

export const environment = envInstance.environment;
