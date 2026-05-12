export enum LogisticVariablesEnum {
  CAJA = 0,
  PALE = 1,
  SEMIPALE = 2
}
export declare type ShowLogisticVariablesType =
  | LogisticVariablesEnum.CAJA
  | LogisticVariablesEnum.PALE
  | LogisticVariablesEnum.SEMIPALE;

export enum BasesEnum {
  PALETA = 1,
  MEDIA_PALETA_MEDIA_PALETA = 2,
  CUARTO_PALETA_CUARTO_PALETA_CUARTO_PALETA = 3,
  MEDIA_PALETA_CUARTO_PALETA = 4,
  CUARTO_PALETA_MEDIA_PALETA = 5,
  MEDIA_PALETA = 6,
  CUARTO_PALETA = 7
}

export declare type ShowBasesType =
  | BasesEnum.PALETA
  | BasesEnum.MEDIA_PALETA_MEDIA_PALETA
  | BasesEnum.CUARTO_PALETA
  | BasesEnum.MEDIA_PALETA_CUARTO_PALETA
  | BasesEnum.CUARTO_PALETA_MEDIA_PALETA
  | BasesEnum.MEDIA_PALETA
  | BasesEnum.CUARTO_PALETA;
