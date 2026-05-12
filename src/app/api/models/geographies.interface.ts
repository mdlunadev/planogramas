export interface GeographicalLimitsResquest {
  codigoEstructura: number[] | number;
  codigoTipo: number;
  esMntoTallas: boolean;
  codigos?:number[];
  esActiva?: boolean;
  codigosBloques?:number[];
  codigosComunidades?:number[];
  codigosProvincias?:number[];
  codigosZonas?:number[];
  locale?: string;
  reglas?:any[]
}

export interface GeographicalLimitsResponse {
  datos:{
    items: GeographicalLimitsItem[];
    totalItemsCount: number;
  }
}

export interface GeographicalLimitsItem {
  codigo: number;
  nombre: string;
  nombreCorto?: string;
  checked?: boolean;
}

export interface ProvinceResponse{
  datos: {
      totalItemsCount: number,
      items: ProvinceItem[]
  }
}
export interface ProvinceItem{
  codigoPais: number;
  codigo: number;
  nombre:string;
  comunidadAutonoma: {
      codigo: number;
      nombre: string;
      nombreCorto: string;
  },
  codigoProvinciaPais: number;
}
