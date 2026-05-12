import { Agujeros, Elementos } from 'app/api/models';
import { BasesEnum, RackTypeEnum, SupportTypeEnum } from '../model';

export const BASES_1P = [
  {
    codigo: BasesEnum.PALETA,
    descripcionCorta: '1P',
    descripcionLarga: 'Paleta',
    esPorDefecto: false
  },
  {
    codigo: BasesEnum.MEDIA_PALETA_MEDIA_PALETA,
    descripcionCorta: '1/2P - 1/2P',
    descripcionLarga: 'Media Paleta - Media Paleta',
    esPorDefecto: true
  },
  {
    codigo: BasesEnum.CUARTO_PALETA_CUARTO_PALETA_CUARTO_PALETA,
    descripcionCorta: '1/4P - 1/4P - 1/4P',
    descripcionLarga: 'Cuarto de Paleta - Cuarto de Paleta - Cuarto de Paleta',
    esPorDefecto: false
  },
  {
    codigo: BasesEnum.MEDIA_PALETA_CUARTO_PALETA,
    descripcionCorta: '1/2P - 1/4P',
    descripcionLarga: 'Media Paleta - Cuarto de Paleta',
    esPorDefecto: false
  },
  {
    codigo: BasesEnum.CUARTO_PALETA_MEDIA_PALETA,
    descripcionCorta: '1/4P - 1/2P',
    descripcionLarga: 'Cuarto de Paleta - Media Paleta',
    esPorDefecto: false
  }
];
export const BASES_1_2P = [
  {
    codigo: BasesEnum.MEDIA_PALETA,
    descripcionCorta: '1/2P',
    descripcionLarga: 'Media Paleta',
    esPorDefecto: true
  },
  {
    codigo: BasesEnum.CUARTO_PALETA,
    descripcionCorta: '1/4P',
    descripcionLarga: 'Cuarto de Paleta',
    esPorDefecto: false
  }
];

export const RACKS = {
  datos: {
    items: [
      {
        codigo: RackTypeEnum.PALETIZADO,
        esEntero: true,
        esPaletizado: true,
        numeroEspacio: 1.0,
        descripcionCorta: '1 P',
        descripcionLarga: 'Paleta',
        numOrden: 1,
        bases: BASES_1P
      },
      {
        codigo: RackTypeEnum.PALETIZADO_MEDIO,
        esEntero: false,
        esPaletizado: true,
        numeroEspacio: 0.5,
        descripcionCorta: '1/2 P',
        descripcionLarga: 'Media Paleta',
        numOrden: 2,
        bases: BASES_1_2P
      },
      {
        codigo: RackTypeEnum.NO_PALETIZADO,
        esEntero: true,
        esPaletizado: false,
        numeroEspacio: 1.0,
        descripcionCorta: '1 NP',
        descripcionLarga: 'No Paleta',
        numOrden: 3,
        bases: null
      },
      {
        codigo: RackTypeEnum.NO_PALETIZADO_MEDIO,
        esEntero: false,
        esPaletizado: false,
        numeroEspacio: 0.5,
        descripcionCorta: '1/2 NP',
        descripcionLarga: 'No Media Paleta',
        numOrden: 4,
        bases: null
      },
      {
        codigo: RackTypeEnum.MODULO_MMFF,
        esEntero: true,
        esPaletizado: false,
        numeroEspacio: 1,
        descripcionCorta: 'Módulo',
        descripcionLarga: 'Módulo',
        numOrden: 5,
        bases: null
      },
      {
        codigo: RackTypeEnum.PUERTA,
        esEntero: true,
        esPaletizado: false,
        numeroEspacio: 1,
        descripcionCorta: 'Puerta',
        descripcionLarga: 'Puerta',
        numOrden: 6,
        bases: null
      },
      {
        codigo: RackTypeEnum.ISLA,
        esEntero: true,
        esPaletizado: false,
        numeroEspacio: 1,
        descripcionCorta: 'Isla',
        descripcionLarga: 'Isla',
        numOrden: 6,
        bases: null
      }
    ]
  }
};

export const SUPPORTS: Agujeros[] = [
  {
    codigo: null,
    tipoSoporte: SupportTypeEnum.BALDA_NORMAL,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: false,
    esInclinada: false,
    esFuerza: false,
    colorBalda: '',
    descripcion: 'planogramas.soporte_balda_normal',
    libres: [
      {
        codigo: null,
        numeroOrdenTipo: 1,
        descripcion: '',
        numeroAgujeros: 0,
        esCentimetros: false,
        numeroCentimetros: null
      }
    ],
    comentarios: [],
    posiciones: []
  },
  {
    codigo: null,
    tipoSoporte: SupportTypeEnum.BALDA_NORMAL_42,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: true,
    esInclinada: false,
    esFuerza: false,
    colorBalda: '',
    descripcion: 'planogramas.soporte_balda_42cm',
    libres: [
      {
        codigo: null,
        numeroOrdenTipo: 1,
        descripcion: '',
        numeroAgujeros: 0,
        esCentimetros: false,
        numeroCentimetros: null
      }
    ],
    comentarios: [],
    posiciones: []
  },
  {
    codigo: null,
    tipoSoporte: SupportTypeEnum.BALDA_INCLINADA,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: false,
    esInclinada: true,
    esFuerza: false,
    colorBalda: '',
    descripcion: 'planogramas.soporte_balda_inclinada',
    libres: [
      {
        codigo: null,
        numeroOrdenTipo: 1,
        descripcion: '',
        numeroAgujeros: 0,
        esCentimetros: false,
        numeroCentimetros: null
      }
    ],
    comentarios: [],
    posiciones: []
  },
  {
    codigo: null,
    tipoSoporte: SupportTypeEnum.BALDA_INCLINADA_42,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: true,
    esInclinada: true,
    esFuerza: false,
    colorBalda: '',
    descripcion: 'planogramas.soporte_balda_inclinada_42cm',
    libres: [
      {
        codigo: null,
        numeroOrdenTipo: 1,
        descripcion: '',
        numeroAgujeros: 0,
        esCentimetros: false,
        numeroCentimetros: null
      }
    ],
    comentarios: [],
    posiciones: []
  },
  {
    codigo: null,
    tipoSoporte: SupportTypeEnum.BARRA_FUERZA,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: false,
    esInclinada: false,
    esFuerza: true,
    colorBalda: '',
    descripcion: 'planogramas.soporte_barra_fuerza',
    libres: [
      {
        codigo: null,
        numeroOrdenTipo: 1,
        descripcion: '',
        numeroAgujeros: 0,
        esCentimetros: false,
        numeroCentimetros: null
      }
    ],
    comentarios: [],
    posiciones: []
  },
  {
    codigo: null,
    colorBalda: '',
    tipoSoporte: SupportTypeEnum.BARRA_FUERZA_42,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: true,
    esInclinada: false,
    esFuerza: true,
    descripcion: 'planogramas.soporte_barra_fuerza_42cm',
    libres: [
      {
        codigo: null,
        numeroOrdenTipo: 1,
        descripcion: '',
        numeroAgujeros: 0,
        esCentimetros: false,
        numeroCentimetros: null
      }
    ],
    comentarios: [],
    posiciones: []
  }
];

export const VERTICAL_SEPARATOR: Agujeros[] = [
  {
    codigo: null,
    colorBalda: '',
    tipoSoporte: SupportTypeEnum.SEPARADOR_VERTICAL_ISLA,
    numeroOrdenAgujero: 0,
    esBase: false,
    esBalda412: false,
    esInclinada: false,
    esFuerza: false,
    descripcion: 'planogramas.soporte_separador_vertical',
    libres: null,
    comentarios: [],
    posiciones: []
  }
];
export const HORIZT_SEPARATOR: Elementos[] = [
  {
    numeroOrden: 0,
    tipo: 4,
    separador: { codigo: null, tipo: 1 },
    tornillo: null,
    comentarios: null,
    grupoTornillos: null
  }
];
