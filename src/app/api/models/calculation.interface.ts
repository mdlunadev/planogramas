import { CloseCenter } from 'app/api/models/close-center.interface';
import { NeedDataSummary, NeedDataDetail } from 'app/api/models/need-data.interface';

export interface CalculationRequestParams {
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoCentro: number;
    marcaFechas?: string
    tipoCalculo: number;
    diasMasVenta: number;
    variacion: number;
    fechas: string[];
    centrosExcep?: CloseCenter[];
  };
}

export interface MassCalculationRequestParams {
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigosCentrosPicoteo: number[];
    marcaFechas?: string
    tipoCalculo: number;
    diasMasVenta: number;
    variacion: number;
    fechas: string[];
  };
}

export interface RecalculationRequestParams {
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoCalculo: number,
    propuestasPorSalida: RecalculationDataProposal[]
  }
}

export interface CalculationPreviousRequest {
  codigoCentro: number | undefined;
  marcaFechas: string | undefined;
  tipoCalculo: number | undefined;
  diasMasVenta: number | undefined;
  variacion: number | undefined;
  fechas: string[] | undefined;
}


export interface CalculationResponse{
  datos: {
    codigoPeticion: number;
  }
}

export interface CalculationInfoRequest{
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoPeticion?: number;
  }
}

export interface CalculationByCenterRequest{
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoCentro?: number;
  }
}

export interface CalculationByCodeRequest{
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoCalculo: number;
  }
}
export interface CalculationForSaveRequest{
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoCalculo: number;
    comentarioEstudio: string;
    datosPropuesta: CalculationDataProposalToSave[];
    datosOrdenReduccion: CalculationDataOrder[];
    datosOrdenCajaCesta: CalculationDataOrder[];
    codigoCentro?: number;
    marcaEnvioObras?: boolean;
    marcaEnvioPropuesta?: boolean;
    marcaEnvioOrdenReduccion?: boolean;
    marcaEnvioOrdenCajaCesta?: boolean;
  }
}

export interface CalculationForSaveResponse{
  datos: {
    codigoCalculo: number;
    marcaEstudioGuardado?: boolean;
    marcaEstudioEnviado?: boolean;
  }
}

export interface CalculationHistoryFilterRequest{
  locale: string;
  codigoUsuarioCreacion?: string;
  datos: {
    codigoCentro?: number,
    tipoCalculo?: number,
    numEstadoEstudio?: number,
    fechaDesde?: string,
    fechaHasta?: string
  }
}

export interface CalculationHistoryInfo{
  codigoCalculo: number;
  fechaCreacion: string;
  fechaModificacion: string;
  codigoCentro: number;
  descCentro: string;
  codigoTipoCalculo: number;
  descTipoCalculo: string;
  numEstadoEstudio: number;
  descEstadoEstudio: string;
  comentarioEstudio: string;
}

export interface CalculationHistoryResponse{
  datos: {
    datosEstudios: CalculationHistoryInfo[]
  }
}

export interface CalculationInfoResponse{
  datos: {
    codigoCalculo: number;
    numEstadoCalculo?: number;
    comentarioEstudio: string;
    descEstadoEstudio?: string;
    numEstadoEstudio?: number;
    fechaCreacion?: string;
    fechaModificacion?: string;
    marcaMasivo?: string;
    ordenCajaCestaEnviado?: boolean;
    ordenReduccionEnviado?: boolean;
    propuestaEnviada?: boolean;
    codigoCentro?: number;
    marcaFechas?: string;
    fechas?: string[];
    tipoCalculo?: number;
    diasMasVenta?: number;
    variacion?: number;
    estadoEnvioObras?: string; //Delete this property on next version
    datosNecesidadResumen: NeedDataSummary[];
    datosNecesidadDetalle: NeedDataDetail[];
    datosPropuesta: CalculationDataProposal[];
    datosOrdenReduccion: CalculationDataOrder[];
    datosOrdenCajaCesta: CalculationDataOrder[];
  };
}

export interface RecalculationInfoResponse{
  datos: {
    codigoCalculo: number;
    datosOrdenReduccion: CalculationDataOrder[];
    datosOrdenCajaCesta: CalculationDataOrder[];
  }
}

export interface CalculationDataProposal{
  id?: string
  codigoSalida: number;
  codigoTipoCaja: number;
  descTipoCaja: string;
  marcaPropuesta: boolean;
  numEAC: number;
  numNecesidad?: number;
  numPropuesto: number;
  dirty?: boolean
  proposal?: string;
  update?: boolean;
  isEdited?: boolean;
}

export interface CalculationDataProposalToSave{
  codigoSalida: number;
  codigoTipoCaja: number;
  numNecesidad: number;
}

export interface RecalculationDataProposal{
  codigoSalida: number;
  codigoTipoCajaNecesidad: number;
  numNecesidad: number;
}

export interface CalculationDataOrder{
  codigoSalida: number;
  codigoTipoReduccion: number | undefined;
  numOrden: number;
  codigoTipoCaja1: number | undefined;
  numCajasTipo1: number | undefined;
  codigoTipoCaja2: number | undefined;
  numCajasTipo2: number | undefined;
  codigoTipoCaja3: number | undefined;
  numCajasTipo3: number | undefined;
  codigoTipoCaja4?: number | undefined;
  numCajasTipo4?: number | undefined;
  numCmCubas: number | undefined;
  marcaEnvioObras?: number | undefined;
  isSelected?: boolean;
  newRegister?: boolean;
  update?: boolean;
  marcaUsuario?: string;
}

export interface CalculationDataOrderToWorks {
  selectedTab: number;
  orders: CalculationDataOrder[];
}

export interface PetitionMasiveResponse {
  datos:{
    codigoPeticion: number;
    codigoCentro: number;
    marcaMasivo: string;
    codigoCentrosPicoteo: number[];
    estado: number;
    marcaFechas: string;
    fecha: string;
    codigoFechas: string;
    centrosExcep: number;
    tipoCalculo: number;
    diasMasVenta: number;
    variacion: number;
  }
}
export interface DeleteMasivoResponse {
  datos: boolean;
}

