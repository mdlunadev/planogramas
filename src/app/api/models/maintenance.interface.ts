export interface MaintenanceRequest{
  locale: string,
  codigoUsuarioCreacion: string | undefined,
  datos: {}
}

export interface MaintenanceSaveResponse {
  datos: {
    numParametrosModificados?: number,
    numParametrosInsertados?: number,
    numParametrosEliminados?: number,
  }
}

export interface GeneralParamsRequest {
  locale: string,
  codigoUsuarioCreacion: string | undefined,
  datos: {
    codigoParametro?: string
  }
}

export interface GeneralParamsResponse {
  datos: {
    datosParametros: GeneralParam[]
  }
}

export interface GeneralParamsSaveRequest{
    locale: string,
    codigoUsuarioCreacion: string | undefined,
    datos: {
      parametros: GeneralParamSimple[]
    }
}

export interface GeneralParamsSaveResponse {
  datos: {
    numParametrosModificados?: number,
    numParametrosInsertados?: number,
  }
}

export interface GeneralParam{
  codigoParametro: string,
  descripcion: string,
  valor: string,
  nombre: string,
  mask: string,
}

export interface GeneralParamSimple{
  codigoParametro: string,
  valor: string,
}

//REDUCTION PARAMS

export interface ReductionParamsHeaderElement{
  lineasTicketDesde: number,
  lineasTicketHasta: number,
  descColumna: string
}

export interface ReductionParamsRow{
  numCajas: number,
  listaColumnas: ReductionParamsColumn[]
}

export interface ReductionParamsColumn{
  lineasTicketDesde: number,
  lineasTicketHasta: number,
  numMaxMedias: number,
}

export interface ReductionParamsResponse{
  datos: {
    datosCabecera: ReductionParamsHeaderElement[],
    datosRejilla: ReductionParamsRow[]
  }
}

export interface ReductionParam {
  cajas: number
}

export interface ReductionParamsSaveRequest{
    locale: string,
    codigoUsuarioCreacion: string | undefined,
    datos: {
      parametrosModificar?: ReductionParamSimple[],
      parametrosInsertar?: ReductionParamSimple[]
    }
}

export interface ReductionParamSimple{
  numCajas: number,
  lineasTicketDesde?: number,
  lineasTicketHasta?: number,
  numMaxMedias: number,
}

//OPENING PARAMS

export interface OpeningParamsHeaderElement{
  numCajas: number,
}

export interface OpeningParamsRow{
  codigoSubtipoTienda: number,
  descSubtipoTienda: string,
  listaColumnas: OpeningParamsColumn[]
}

export interface OpeningParamsColumn{
  numCajas: number,
  numVentaEuros: number,
}

export interface OpeningParamsResponse{
  datos: {
    datosCabecera: OpeningParamsHeaderElement[],
    datosRejilla: OpeningParamsRow[]
  }
}

export interface OpeningParam{
  codigoTienda: number,
  tipoTienda: string,
}

export interface OpeningParamsSaveRequest{
    locale: string,
    codigoUsuarioCreacion: string | undefined,
    datos: {
      parametrosModificar: OpeningParamSimple[],
    }
}

export interface OpeningParamSimple{
  codigoSubtipoTienda: number,
  numCajas: number,
  numVentaEuros: number,
}

//PROPOSAL PARAMS

export interface ProposalParamsRequest{
  locale: string,
  codigoUsuarioCreacion: string | undefined,
  datos: {
    numNecesidad: number,
    numLimiteTramo: number | null
  }
}
export interface ProposalParamsDelete{
  locale: string,
  codigoUsuarioCreacion: string | undefined,
  datos: {
    parametrosEliminar:{
      numNecesidadEAC: number,
      numLimiteTramoEAC: number,
    }[]
  }
}
export interface ProposalParamsResponse{
  datos: {
    datosNecesidades: ProposalNeed[],
    datosTramosNecesidad: ProposalLimit[],
    datosCrecimientosVentas: ProposalGrowth[]
  }
}

export interface ProposalNeed{
  numNecesidad: number,
  descNecesidad: string
}

export interface ProposalLimit{
  numNecesidad: number,
  numLimiteTramo: number
  descTramo: string
}

export interface ProposalGrowth{
  id?: number,
  numNecesidadEAC: number | undefined,
  numLimiteTramoEAC: number | undefined,
  numLimiteCrecimientoEAC: number | undefined,
  numNecesidadResultadoEAC: number | undefined,
  descLimiteCrecimientoEAC: string | undefined,
  descNecesidadResultadoEAC: string | undefined
  numNecesidadEFC: number | undefined,
  numLimiteTramoEFC: number | undefined,
  numLimiteCrecimientoEFC: number | undefined,
  numNecesidadResultadoEFC: number
}

export interface ProposalDialogParams {
  modalType: string;
  needSelected: number;
  limitSelected: number;
  growths: ProposalGrowth[];
  needs: ProposalNeed[];
}

export interface ProposalParamsSaveRequest{
  locale: string,
  codigoUsuarioCreacion: string | undefined,
  datos: ProposalParamsToSave
}

export interface ProposalModifiedParam{
  numNecesidadEAC: number,
  numLimiteTramoEAC: number,
  numLimiteCrecimientoEAC: number,
  numNecesidadEFC: number,
  numLimiteTramoEFC: number,
  numLimiteCrecimientoEFC: number
  numNecesidadResultadoEFC: number
}

export interface ProposalAddedParam{
  numNecesidadEFC: number,
  numLimiteTramoEFC: number,
  numLimiteCrecimientoEFC: number
  numNecesidadResultadoEFC: number
}

export interface ProposalDeletedParam{
  numNecesidadEAC: number,
  numLimiteTramoEAC: number,
  numLimiteCrecimientoEAC: number,
}

export interface ProposalParamsToSave{
  esBorrarParametros?: boolean,
  parametrosModificar?: ProposalModifiedParam[],
  parametrosInsertar?: ProposalAddedParam[],
  parametrosEliminar?: ProposalDeletedParam[]
}


