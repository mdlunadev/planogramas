import { GeographicGrouperTypes, GeographicOrderScopeTypes, GeographicScopeTypes } from './geographic-scope-group-type';

export interface AdvanceListGeographicLimit {
  codigoItem: number;
  codigoOrderAmbito: GeographicOrderScopeTypes;
  codigoTipoAmbito: GeographicScopeTypes;
  esAgrupadorGeografico: boolean;
  agrupadorGeografico: { codigo: GeographicGrouperTypes; descripcion: string } | null;
  checked: boolean;
  descripcion: string;
  checkCompare?: boolean;
}
