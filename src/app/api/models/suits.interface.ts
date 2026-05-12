


export interface SuitsSummaryResponse {
  datos: {
    totalItemsCount: number;
    items: SuitsSummaryItem[]
  }
}

export interface SuitsSummaryItem {
  codigoUsuarioCreacion?: string;
  codigoUsuarioModificacion?: string;
  fechaCreacion?: number
  fechaModificacion?: number
  codigo: number
  esActiva: boolean
  esAsignable: boolean
  codigoEstado:string;
  esOchoAsterisco: true,
  numeroModulos: number
  descripcion: string;
  geografia: string;
  hijas?: string[],
  tieneEstantesAltos?: boolean
  tieneModulosBajos?: boolean
  esBajoMod?: boolean
  esAltoMod?: boolean
  usuarioCreacion?: string;
  usuarioModificacion?: string;
  isSelected?: boolean;
}
