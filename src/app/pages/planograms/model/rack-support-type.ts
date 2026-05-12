export enum RackTypeEnum {
  PALETIZADO = 1,
  NO_PALETIZADO = 2,
  PALETIZADO_MEDIO = 3,
  NO_PALETIZADO_MEDIO = 4,
  MODULO_MMFF = 5,
  PUERTA = 6,
  ISLA = 7
}

export declare type RackType =
  | RackTypeEnum.PALETIZADO
  | RackTypeEnum.PALETIZADO_MEDIO
  | RackTypeEnum.NO_PALETIZADO
  | RackTypeEnum.NO_PALETIZADO_MEDIO
  | RackTypeEnum.MODULO_MMFF
  | RackTypeEnum.PUERTA
  | RackTypeEnum.ISLA;

export enum SupportTypeEnum {
  BALDA_NORMAL = 1,
  BALDA_NORMAL_42 = 2,
  BALDA_INCLINADA = 3,
  BALDA_INCLINADA_42 = 4,
  BARRA_FUERZA = 5,
  BARRA_FUERZA_42 = 6,
  SEPARADOR_VERTICAL_ISLA = 7
}

export declare type SupportType =
  | SupportTypeEnum.BALDA_NORMAL
  | SupportTypeEnum.BALDA_NORMAL_42
  | SupportTypeEnum.BALDA_INCLINADA
  | SupportTypeEnum.BALDA_INCLINADA_42
  | SupportTypeEnum.BARRA_FUERZA
  | SupportTypeEnum.BARRA_FUERZA_42
  | SupportTypeEnum.SEPARADOR_VERTICAL_ISLA;
