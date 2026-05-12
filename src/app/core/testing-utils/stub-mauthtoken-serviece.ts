import { MAuthTokenUser, MToken } from '@mercadona/core/auth-token';
import { of } from 'rxjs';

const mockUser: MAuthTokenUser = {
  email: 'mytestuser@integracion.net',
  username: 'INTEGRACION\\mytestuser',
  operationGroups: ['test']
};
export const mockMToken: MToken = {
  idToken: 'someId',
  idTokenDecoded: null,
  accessToken: 'someId',
  accessTokenDecoded: null,
  expiresAt: 1627901445607,
  operationGroups: ['test']
};

export class MAuthTokenServiceStub {
  isAuthenticated$ = of(true);

  getUser() {
    return of(mockUser);
  }
  getToken() {
    return of(mockMToken);
  }

  logout() {}
}
