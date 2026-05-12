import { FamiliasPlanogramsSummaryRequest, Tornillo, TornilloBase } from ".";

// REQUEST BODY
export interface ProductsRequest {
  codPlanograma: number | null;
  esOchoAsterisco: boolean;
  familias: FamiliasPlanogramsSummaryRequest[];
  reglas: RuleRequest[],
  tornillosPl: number[]
}

export interface ProductDetailRequest {
  codigo: number,
  codPlanograma: number | null;
  esOchoAsterisco: boolean;
  familias: FamiliasPlanogramsSummaryRequest[];
  reglas: RuleRequest[]
}

export interface RuleRequest {
  codigo: number | null;
  inclusiones: InclusionesRequest[],
  exclusiones?: ExclusionesRequest[]
}

export interface InclusionesRequest {
  codigo: number | null;
  tipoAmbito: number;
  esTodo: boolean
  agrupadorGeografico?: number;
  bloqueLogistico?: number;
  centro?: number;
  comunidadAutonoma?: number;
  provincia?: number;
  zonaComercial?: number;
}
export interface ExclusionesRequest {
  codigo: number | null;
  tipoAmbito: number;
  agrupadorGeografico?: number;
  bloqueLogistico?: number;
  centro?: number;
  comunidadAutonoma?: number;
  provincia?: number;
  zonaComercial?: number;
}

// RESPONSE
export interface ProductsResponse {
  datos: {
    totalItemsCount: number;
    items: ProductItemResponse[]
  }
}
// La interfaz ProductItem debe ser igual a la interfaz Tornillos de los modulos
export interface ProductItemResponse extends TornilloBase {
}
export interface ProductItem extends Tornillo {
}
export interface LogisticVariableItem {
  codigoVariableLogistica: number;
  descripcion: string;
}

export interface LogisticVariableDetail extends LogisticVariableItem {
  alto: number;
  ancho: number;
  largo: number;
  unidadesFormato: number[];
}

export interface ProductDetail {
  codigo: number;
  altoTornillo: number;
  anchoTornillo: number;
  largoTornillo: number;
  altoCajaExpositora: number | null;
  anchoCajaExpositora: number | null;
  largoCajaExpositora: number | null;
  variablesLogisticas: LogisticVariableDetail[];
}

export interface ProductDetailResponse {
  datos: ProductDetail
}

export interface ProductImgIdResponse {
  data: {
    images: ProductImgIdData[]
  },
  metadata: {
    code: string,
    description: string
  }
}
export interface ProductImgIdData {
  imageId: string;
  description: string;
  originalFileSize: number;
  productImageArchiveTypeId: string;
  productImageSideId: string;
  productImageAngleTypeId: string;
  productImageEnvelopeTypeId: string;
  productImageScopeTypesId: string[];
  productId: string;
  productVariantTypeId: string;
  productVariantId: string;
  createDate: string;
  updateDate: string;
}
export interface ProductImgResponse {
  datos: ProductImg
}

export interface ProductImgCache {
  codigo: number;
  img: ProductImg
}

export interface ProductImg {
  file: string | null;
  fileName: string | null;
  mimeType: string | null;
}


