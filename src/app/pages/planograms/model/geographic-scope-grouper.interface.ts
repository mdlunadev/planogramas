import { GeographicGrouperTypes, GeographicOrderScopeTypes, GeographicScopeTypes } from '.';

export interface GeographicScope {
  codigoOrdenAmbito: GeographicOrderScopeTypes;
  codigoTipoAmbito: GeographicScopeTypes;
  esAgrupadorGeografico: boolean;
  codigoAgrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null;
  codigoPais: number | null;
  descripcion: string;
  descripcionPlurales?: string;
}
