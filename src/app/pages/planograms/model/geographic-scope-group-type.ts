export enum GeographicOrderScopeEnum {
  PENINSULA_BALEARES = 1,
  PENINSULA = 2,
  COMUNIDAD = 3,
  PROVINCIA = 4,
  BLOQUE = 5,
  ZONA = 6,
  CENTRO = 7
}
export enum GeographicScopeEnum {
  AGRUPADOR = 1,
  COMUNIDAD = 2,
  BLOQUE = 3,
  PROVINCIA = 4,
  ZONA = 5,
  CENTRO = 6
}
export enum GeographicGrouperEnum {
  PENINSULA = 1,
  PENINSULA_BALEARES = 2
}

export type GeographicOrderScopeTypes =
  | GeographicOrderScopeEnum.PENINSULA_BALEARES
  | GeographicOrderScopeEnum.PENINSULA
  | GeographicOrderScopeEnum.COMUNIDAD
  | GeographicOrderScopeEnum.CENTRO
  | GeographicOrderScopeEnum.BLOQUE
  | GeographicOrderScopeEnum.ZONA
  | GeographicOrderScopeEnum.PROVINCIA;

export type GeographicScopeTypes =
  | GeographicScopeEnum.AGRUPADOR
  | GeographicScopeEnum.COMUNIDAD
  | GeographicScopeEnum.CENTRO
  | GeographicScopeEnum.BLOQUE
  | GeographicScopeEnum.ZONA
  | GeographicScopeEnum.PROVINCIA;

export type GeographicGrouperTypes = GeographicGrouperEnum.PENINSULA | GeographicGrouperEnum.PENINSULA_BALEARES;
