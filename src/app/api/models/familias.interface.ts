import { Structur } from './planograms.interface';
export interface FamiliasSummaryResponse {
  datos: {
    totalItemsCount: number;
    items: FamiliasSummaryItemsResponse[];
  };
}

export interface FamiliasSummaryBase {
  clave: number;
  codigoFamilia: number;
  codigoImagenFamilia: number | null;
  descripcionFamilia: string;
  esFamiliaBorrada: boolean;
  esFamiliaMMFF: boolean;
  estructura: Structur;
  versionFamilia: number;
  pictograma?:string;
}
export interface FamiliasSummaryItemsResponse extends FamiliasSummaryBase {
}
export interface FamiliasSummary extends FamiliasSummaryBase {
  descripcionFamiliaOriginal: string;
}

export interface FamiliasAnclaSummaryBase {
  clave: number;
  codigoFamilia: number;
  versionFamilia: number;
  descripcionFamilia: string;
  codigoEstructura: number;
  esFamiliaMMFF: boolean;
  fechaDesde: string;
  fechaHasta: string;
}

export interface FamiliasAnclaSummaryItemsResponse extends FamiliasAnclaSummaryBase {
}

export interface FamiliasAnclaSummaryResponse {
  datos: {
    totalItemsCount: number;
    items: FamiliasAnclaSummaryItemsResponse[];
  };
}

export interface SaveFamilyAnchorBase {
  codigoFamilia: number | null;
  vesionFamilia?: number | null;
  codigoEstructura: number | null;
  esFamiliaMMFF: boolean;
  fechaDesde: string;
  fechaHasta: string;
}
export interface SaveFamilyAnchorRequest extends SaveFamilyAnchorBase{

}

export interface SaveFamilyAnchorResponse {
datos:{
  item: SaveFamilyAnchorBase
}
}
export interface FamiliesCheckAnchorBase {
  codigoEstructura: number;
  codigoFamilia: number;
  versionFamilia: number;
  esFamiliaBorrada: boolean;
  esFamiliaMMFF: boolean;
}

export interface FamiliesCheckAnchorRequest {
  familias: FamiliesCheckAnchorBase[]
}
export interface FamiliesCheckAnchorDatosResponse {
    anclaDistinta: boolean;
    anclaCalculada: boolean;
}
export interface FamiliesCheckAnchorResponse {
  datos: FamiliesCheckAnchorDatosResponse;
}

