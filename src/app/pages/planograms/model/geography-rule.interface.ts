import { GeographicGrouperTypes } from '.';
import { GeographicScopeTypes } from './geographic-scope-group-type';

export interface GeographyRule {
  codigo: number | null;
  tiposAmbitosInclusion: InclusionScopeType[];
  tiposAmbitosExclusion: ExclusionScopeType[] | null;
}

export interface InclusionScopeType {
  codigoAmbito: number;
  agrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null;
  codigoOrdenAmbito: number;
  descripcion: string;
  descripcionCorta: string;
  esTodo: boolean;
  inclusiones: InclusionesItem[];
}

export interface ExclusionScopeType {
  codigoAmbito: number;
  agrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null;
  codigoOrdenAmbito: number;
  descripcion: string;
  descripcionCorta: string;
  exclusiones: ExclusionesItem[];
}

export interface InclusionesItem {
  codigo: number;
  codigoInclusion: number | null;
  nombre: string;
}
export interface ExclusionesItem {
  codigo: number;
  codigoExclusion: number | null;
  nombre: string;
}

export interface ChipsItem {
  descripcion: string;
  codigo: GeographicScopeTypes | null;
  esAgrupadorGeografico: boolean;
  agrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null;
  items: { codigo: number; nombre: string }[];
  esTodo: boolean;
}
