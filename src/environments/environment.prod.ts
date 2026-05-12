import { MLoggerLevel } from '@mercadona/core/logger';
import { MPlatformEnvironment } from '@mercadona/core/platform';
import { MEnviroment } from '@mercadona/core/utils/environment';

/**
 * PRO environment variables
 */
const localEnvironment = {
  production: true,
  logLevel: MLoggerLevel.TRACE,
  configToken: {
    clientId: 'a07e7ab2-305b-42ec-b21d-eb40aff80ee3',
    stsServer: 'https://fed.mercadona.com/adfs',
    resource: '/mercadonafront/audience/cetp/',
    scope: ['openid']
  },
  restServiceImages: {
    url: '/ucmwl-bucmdm/restful/product/product-images/v1/',
    scope: ['openid'],
    resource: 'https://api.mercadona.com:8443/restful/product/product-images/v1/'
  },
  restService: {
    url: '',
    scope: ['openid'],
    resource: 'audience://mercadonaapis/apps/cets/v1/'
  },
  apiBasePath: 'api-pro-base-path',
  apiImagesBasePath: 'api-images-pro-base-path',
  env: 'pro' as MPlatformEnvironment
};

const envInstance = new MEnviroment('cetp', localEnvironment);

export const environment = envInstance.environment;
