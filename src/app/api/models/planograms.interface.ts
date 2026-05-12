import { ProductStatusEnum } from '@pages/planograms/config/conversion-planogram-type';
import { PlanogramCreateStateType } from "@pages/planograms/config/planogrma-create-state";
import { RackStateType } from "@pages/planograms/config/rack-state";
import { ExclusionesItem, GeographyRule, InclusionesItem, RackType, SupportType } from "@pages/planograms/model";
import { PublicationStatusType } from "@pages/planograms/model/publication-status";
import { FamiliasSummary, LogisticVariableItem } from ".";
import { FamiliasSummaryItemsResponse } from "./familias.interface";


//LISTADO DE PLANOGRAMAS
export interface PlanogramsSummaryRequest {
  estado: PublicationStatusType;
  familias: FamiliasPlanogramsSummaryRequest[],
  modulos?: number[][]
}

export interface FamiliasPlanogramsSummaryRequest {
  codigoFamilia: number;
  versionFamilia: number;
  codigoEstructura: number;
  localeEstructura?: string;
  esFamiliaMMFF: boolean;
}
export interface PlanogramsSummaryResponse {
  datos: {
    totalItemsCount: number;
    items: PlanogramsSummary[]
  }
}
export interface PlanogramsSummary {
  numeroModulos: number;
  planogramas: PlanogramsSummaryItem[];
}

export interface PlanogramsSummaryItem {
  codigo: number;
  numeroModulos: number;
  familias: FamiliasSummary[],
  descripcionConcatenada?: string,
  geografia: string;
  estado: PublicationStatusType;
  otrasVersiones: boolean;
  fecha: string;
  usuario: string;
  isSelected?: boolean;
}

export interface PlanogramsSummaryItemGroupBy {
  numeroModulos: number;
  planogramas: { estado: PublicationStatusType, items: PlanogramsSummaryItem[] }[];
}

export interface Structur {
  codigoEstructura: number;
  numOrdenEstructura: number;
  descripcionEstructura: string;
  descripcionCortaEstructura: string;
  localeEstructura: string;
}
export interface PlanogramVersionResponse {
  totalItemsCount: number,
  items: PlanogramVersionItem[]
}
export interface PlanogramVersionItem {
  version: number;
  fechaCreacion: string;
  comentario: string;
  usuarioCreacion: string;
  cambios: string[];
  esVersionActual: boolean;
  estado: string;
}
export interface PlanogramConversionTypeResponse {
  datos: {
    totalItemsCount: number;
    items: PlanogramConversionType[]
  }
}
export interface PlanogramConversionType {
  codigo: number;
  descripcion: string;
}

//CONSULA DE UN PLANOGRAMAS
export interface PlanogramaGenericResponse {
  datos: {
    codigo: number;
    version: number;
  }
}
export interface PlanogramaResponse {
  datos: {
    codigo: number;
    version: number;
    estado: string;
    esOchoAsterisco: boolean;
    numeroModulos: number;
    descripcion: string;
    codigoTalla: number | null;
    codigoVersionParrilla: number | null;
    geografia: string;
    comentarios: string | null;
    tipo: {
      codigo: number;
      descripcion: string;
    },
    familias: FamiliasSummaryItemsResponse[],
    reglas: {
      codigo: number;
      tiposAmbitosInclusion: {
        agrupadorGeografico: { codigo: number; descripcion: string } | null;
        codigoAmbito: number;
        descripcion: string;
        descripcionCorta: string;
        esTodo: boolean;
        inclusiones: InclusionesItem[];
      }[];
      tiposAmbitosExclusion: {
        esTodo?: boolean;
        codigoAmbito: number;
        agrupadorGeografico?: { codigo: number; descripcion: string } | null;
        descripcion: string;
        descripcionCorta: string;
        exclusiones: ExclusionesItem[];
      }[] | null;
    }[],
    modulos: {
      codigo: number;
      numeroOrden: number;
      comentarios: string | null;
      comentariosBase: string | null;
      tipo: TipoModulo;
      configuracion: {
        codigo: number;
        descripcion: string;
      };
      agujeros: AgujerosResponse[] | null
    }[]
  }
}

export interface AgujerosResponse extends AgujerosBase {
  codigo:number;
  comentarios: string | null;
  posiciones: PosicionesResponse[]
}
export interface PosicionesResponse extends PosicionesBase {
  codigo: number;
  comentarios: string | null;
  elementos: ElementosResponse[] | null
}

export interface ElementosResponse extends ElementosBase {
  tornillo: TornilloResponse | null;
  comentarios: Comentario | null;
  grupoTornillos: GrupoTornillosResponse | null;
  separador: SeparadorResponse | null;

}
export interface SeparadorResponse{
  codigo: number;
  tipo: {codigo: number; descripcionCorta: string; descripcionLarga: string;}
}
export interface TornilloResponse extends TornilloBase {
  comentarios: string | null;
}

export interface GrupoTornillosResponse extends GrupoTornillosBase {
  alturas: AgujerosResponse[]
}
export interface Planograma {
  action: PlanogramCreateStateType
  codigo: number | null;
  version: number | null;
  estado: PublicationStatusType;
  esOchoAsterisco: boolean;
  numeroModulos: number;
  descripcion: string;
  codigoTalla: number | null;
  codigoVersionParrilla: number | null;
  geografia: string;
  comentarios: Comentario[];
  tipo: {
    codigo: number;
    descripcion: string;
  },
  familias: FamiliasSummary[],
  reglas: GeographyRule[],
  modulos: Modulo[]
}

// CAMBIAR LUEGO A RACK
export interface Modulo {
  codigo: number | null;
  numeroOrden: number;
  comentarios: Comentario[];
  comentariosBase: Comentario[];
  tipo: TipoModulo;
  configuracion: {
    codigo: number;
    descripcion: string;
  };
  agujeros: Agujeros[];
  libresConfig: {
    header: { id: number; name: string }[]
    enCentimetros: boolean;
    multiple: boolean;
  };
  baseConfiguration?: CalculatedBase | null,
  widthState:RackState
}

export interface RackState{
  state: RackStateType,
  class: string;
}
export interface TipoModulo {
  codigo: RackType;
  esEntero: boolean;
  esPaletizado: boolean;
  numeroEspacio: number;
  descripcionCorta: string;
  descripcionLarga: string;
  base: BaseModulo | null;
  bases?: BaseModulo[] | null;
  calculatedBases?: CalculatedBase[] | null;
}
export interface BaseModulo {
  codigo: number;
  descripcionCorta: string;
  descripcionLarga: string | null;
  esPorDefecto?: boolean
  paletas?: { numOrden: number; descripcionCorta: string; descripcionLarga: string; }[];
  contieneElementos?: boolean;
}

// CAMBIAR LUEGO A SUPPORT
export interface AgujerosBase {
  numeroOrdenAgujero?: number;
  esBase: boolean;
  esBalda412: boolean;
  esInclinada: boolean;
  esFuerza: boolean;
  libres: Libre[] | null;
  colorBalda: string;
}
export interface Agujeros extends AgujerosBase {
  codigo: number | null;
  tipoSoporte: SupportType | null
  descripcion: string;
  comentarios: Comentario[];
  posiciones: Posiciones[];
}

// ESTAS SON LAS COLUMNAS DE AGUGEROS
export interface Libre {
  codigo: number | null;
  numeroOrdenTipo: number;
  descripcion: string | null;
  numeroAgujeros: number | null;
  esCentimetros: boolean,
  numeroCentimetros: number | null;
}
export interface PosicionesBase {
  codigo: number | null;
  numeroOrden?: number;
  esBloqueo: boolean;
}
export interface Posiciones extends PosicionesBase {
  comentarios: Comentario[];
  elementos: Elementos[];
}
export interface ElementosBase {
  numeroOrden?: number;
  tipo: number;

}
export interface Separador{
  codigo: number | null;
  tipo: number
}
export interface Elementos extends ElementosBase {
  tornillo: Tornillo | null;
  comentarios: Comentario[] | null;
  grupoTornillos: GrupoTornillos | null;
  separador: Separador | null
}

export interface Separador{
  codigo: number | null;
  tipo: number
}
export interface GrupoTornillosBase {
  codigo: number | null;
  tipo: {
    codigo: number;
    descripcionCorta: string;
    descripcionLarga: string;
  },
  esSustituto: boolean;
}
export interface GrupoTornillos extends GrupoTornillosBase {
  alturas: Agujeros[]
}
export interface TornilloBase {
  codigo: number;
  descripcion: string;
  descripcionCorta: string;
  estado: string | ProductStatusEnum;
  esDuplicado: boolean;
  numApariciones: number;
  utd: number;
  variablesLogisticas: LogisticVariableItem[];
}
// La interfaz Tornillos debe ser igual a la interfaz ProductItem de la paleta de productos
export interface Tornillo extends TornilloBase {
  comentarios: Comentario[];
  imgFile?: string | null;
}

export interface Comentario {
  codigo: number | null;
  comentario: string;
}


// SAVE PLANOGRAM REQUEST
export interface SavePlanogramRequest {
  codigo: number | null;
  estado: string | null;
  esOchoAsterisco: boolean
  numeroModulos: number;
  descripcion: string;
  codigoTalla: number | null;
  codigoVersionParrilla: number | null;
  familias: SavePlanogramFamiliesRequest[];
  tipo: number;
  geografia: string;
  alias: string;
  comentarios: string | null;
  reglas: SavePlanogramGeographicRule[],
  modulos: SavePlanogramModuloRequest[]
}

export interface RefreshPlanogramRequest extends SavePlanogramRequest{}

export interface SavePlanogramFamiliesRequest {
  codigoFamilia: number;
  versionFamilia: number;
  codigoEstructura: number;
  localeEstructura?: string;
  esFamiliaMMFF: boolean;
}

export interface SavePlanogramGeographicRule {
  codigo: number | null;
  inclusiones: SavePlanogramGeographicInclusionsRequest[];
  exclusiones: SavePlanogramGeographicExclusionsRequest[] | null;
}
export interface SavePlanogramGeographicInclusionsRequest {
  codigo: number | null;
  tipoAmbito: number;
  agrupadorGeografico?: number;
  bloqueLogistico?: number;
  centro?: number;
  comunidadAutonoma?: number;
  provincia?: number;
  zonaComercial?: number;
  esTodo: boolean;
}
export interface SavePlanogramGeographicExclusionsRequest {
  codigo: number | null;
  tipoAmbito: number;
  agrupadorGeografico?: number;
  bloqueLogistico?: number;
  centro?: number;
  comunidadAutonoma?: number;
  provincia?: number;
  zonaComercial?: number;
}

export interface SavePlanogramModuloRequest {
  codigo: number | null;
  numeroOrden: number;
  comentarios: string | null;
  tipo: number;
  base: number | null;
  configuracion: number;
  agujeros: SavePlanogramAgujeroRequest[] |null
}
export interface SavePlanogramAgujeroRequest {
  codigo: number | null;
  numeroOrdenAgujero: number;
  esBalda412: boolean;
  esInclinada: boolean;
  esFuerza: boolean;
  posiciones: SavePlanogramPosicionRequest[] | null;
  libres: SavePlanogramLibreRequest[] | null;
  comentarios: string | null;
}

export interface SavePlanogramPosicionRequest {
  codigo: number | null;
  numeroOrden: number;
  esBloqueo: boolean;
  comentarios: string | null;
  elementos: SavePlanogramElementoRequest[] | null
}

export interface SavePlanogramLibreRequest {
  codigo: number | null;
  numeroOrdenTipo: number;
  descripcion: string | null;
  numeroAgujeros: number | null;
  esCentimetros: boolean;
  numeroCentimetros: number | null;
}

export interface SavePlanogramElementoRequest {
  numeroOrden: number;
  tipo: number;
  grupoTornillos: SavePlanogramGrupoTornillosRequest | null,
  comentarios: { codigo: number | null; comentario: string; } | null,
  tornillo: { codigo: number; comentarios: string | null; } | null
}
export interface SavePlanogramGrupoTornillosRequest {
  codigo: number | null;
  tipo: number;
  esSustituto: boolean;
  alturas: SavePlanogramAgujeroRequest[] | null
}

export interface CalculatedBase {
  defaultWidth: number[];
  pixelWidth: number[];
  name: string[];
  elements: number;
}

export interface IndexElements {
  indexModulo: number;
  indexAgujero: number;
  indexPosicion: number;
  indexElemento: number;
  indexAltura: number;
  indexGrupoPosicion: number;
  indexMovido: number;
  esGrupo: boolean;
}
