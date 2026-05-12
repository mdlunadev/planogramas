export interface CenterSummaryResponse {
  datos: {
    totalItemsCount: number;
    items: Center[];
  };
}

export interface Center {
  codigo: number;
  direccion: string;
  estructura: CenterStructure;
  fechaApertura: number;
  lat?: number;
  lng?: number;
  nombre: string;
  poblacion: string;
  title?: string;
  selected?: boolean;
}

export interface CenterStructure {
  codigo: number;
  nombre: string;
}

export interface CenterRequestParams {
  locale: string,
  codigos?: number[],
  codigoPais?: number
}

export interface CenterDescription {
  codigoCentro : number,
  nombreCentro : string
}
