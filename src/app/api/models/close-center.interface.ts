export interface CloseCenter {
  codigoCentro: number;
  descCentro: string;
  fechaInicio: string;
  fechaFin: string;
  fechaApertura: string;
  fechaCierre: string;
  porcAfeccion: number;
  numKM?: number;
  tipoCierre: string;
  marcaSeleccionado: number;
  marcaUsuario?: number;
  isSelected?: boolean;
}

export interface CloseCenterSummaryResponse {
  datos: {
    centrosCercanos: CloseCenter[];
  };
}

export interface CloseCenterRequest {
  locale: string;
  codigoUsuarioCreacion?: string | undefined;
  datos: {
    codigoCentroCalculo: number;
    fechas: string[];
    diasMasVenta: number;
    //marcaFechas: string;
    codigoCentroCercano?: number;
  }
}


