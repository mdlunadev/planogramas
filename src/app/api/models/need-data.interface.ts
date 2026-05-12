export interface NeedDataSummary {
  codigoSalida: number;
  tipoVenta: string;
  numLineaTicket: number;
  porcTendencia: number;
  numSimplesMin: number;
  porcTickets: number;
  porcVenta: number
}

export interface NeedDataDetail {
  numCajasEAC: number;
  numCajasNecesidad: number;
  codigoSalida: number;
  numTramosCriticos: number;
  marcaUsoOptimo: number;
  fechaNecesidad: string;
  numVentaEuros: number;
}

export interface NeedOptimalUseRequest{
  locale: string;
  codigoUsuarioCreacion?: string | undefined;
  datos: {
    codigoCalculo: number;
    codigoSalida: number;
    fechaNecesidad: string;
  }
}

export interface NeedOptimalUseSummary {
  datos: {
    necesidades: NeedOptimalUse[];
  }
}

export interface NeedOptimalUse{
  numNecesidad: number;
  numEAC: number;
  numTramosCriticos: number;
  codigoTipoNecesidad: number;
  datosNecesidadPositiva?: NeedPositiveData[];
  datosNecesidadNegativa?: NeedNegativeData[];
}

export interface NeedPositiveData{
  codigoCaja: number;
  codigoTipoCaja: number;
  descTipoCaja: string;
  numUsoOptimo: number;
  numAbre: number;
}

export interface NeedNegativeData{
  numOrden: number;
  descOrden?: string;
  numTicketsCriticos: number;
  numTicketsAnual: number;
}

export interface NeedOptimalUseModalSummary{
  selectedNeed: NeedDataDetail;
  optimalUse: NeedOptimalUse[];
}

