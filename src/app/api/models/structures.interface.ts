export interface StructuresResponse {
  datos: {
    totalItemsCount: number;
    items: Structures[];
  }
}

export interface Structures {
  codigoEstructura: number;
  numOrdenEstructura: number;
  descripcionCortaEstructura: string;
  descripcionEstructura: string;
  localeEstructura: string;
}



