export enum ConversionPlanogramEnum {
  NORMAL = 1,
  ESTANTES_ELEVADOS = 2,
  MODULOS_BAJOS = 3
}

export enum ProductStatusEnum {
  ACTIVO = 'A',
  NUEVO = 'R',
  BAJA = 'B',
  NO_DISPONIBLE = 'S',
  CAMBIO_FAMILIA = 'C'
}

export declare type ConversionPlanogramType =
  | ConversionPlanogramEnum.NORMAL
  | ConversionPlanogramEnum.ESTANTES_ELEVADOS
  | ConversionPlanogramEnum.MODULOS_BAJOS;
