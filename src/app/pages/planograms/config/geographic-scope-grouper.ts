import { GeographicGrouperEnum, GeographicOrderScopeEnum, GeographicScope, GeographicScopeEnum } from '../model';

export const D_CET_TIPO_CENTRO = { codigoTipoCentro: 1, nombre: 'Tienda' };
//ESPAÑA RET | NO RET
export const D_CET_TIPO_AMBITO: GeographicScope[] = [
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.PENINSULA_BALEARES,
    codigoTipoAmbito: GeographicScopeEnum.AGRUPADOR,
    esAgrupadorGeografico: true,
    codigoAgrupadorGeografico: {
      codigo: GeographicGrouperEnum.PENINSULA_BALEARES,
      descripcion: 'Península y Baleares'
    },
    codigoPais: 34,
    descripcion: 'Península y Baleares',
    descripcionPlurales: 'Península y Baleares'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.PENINSULA,
    codigoTipoAmbito: GeographicScopeEnum.AGRUPADOR,
    esAgrupadorGeografico: true,
    codigoAgrupadorGeografico: {
      codigo: GeographicGrouperEnum.PENINSULA,
      descripcion: 'Península'
    },
    codigoPais: 34,
    descripcion: 'Península',
    descripcionPlurales: 'Península'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.COMUNIDAD,
    codigoTipoAmbito: GeographicScopeEnum.COMUNIDAD,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 34,
    descripcion: 'Comunidad Autónoma',
    descripcionPlurales: 'Comunidades Autónomas'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.PROVINCIA,
    codigoTipoAmbito: GeographicScopeEnum.PROVINCIA,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 34,
    descripcion: 'Provincia',
    descripcionPlurales: 'Provincias'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.BLOQUE,
    codigoTipoAmbito: GeographicScopeEnum.BLOQUE,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 34,
    descripcion: 'Bloque',
    descripcionPlurales: 'Bloques'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.ZONA,
    codigoTipoAmbito: GeographicScopeEnum.ZONA,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 34,
    descripcion: 'Zona',
    descripcionPlurales: 'Zonas'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.CENTRO,
    codigoTipoAmbito: GeographicScopeEnum.CENTRO,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 34,
    descripcion: 'Centro',
    descripcionPlurales: 'Centros'
  }
];
// PORTUGAL
export const D_CET_TIPO_AMBITO_PT: GeographicScope[] = [
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.PROVINCIA,
    codigoTipoAmbito: GeographicScopeEnum.PROVINCIA,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 35,
    descripcion: 'Provincia',
    descripcionPlurales: 'Provincias'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.BLOQUE,
    codigoTipoAmbito: GeographicScopeEnum.BLOQUE,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 35,
    descripcion: 'Bloque',
    descripcionPlurales: 'Bloques'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.ZONA,
    codigoTipoAmbito: GeographicScopeEnum.ZONA,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 35,
    descripcion: 'Zona Comercial',
    descripcionPlurales: 'Zonas Comerciales'
  },
  {
    codigoOrdenAmbito: GeographicOrderScopeEnum.CENTRO,
    codigoTipoAmbito: GeographicScopeEnum.CENTRO,
    esAgrupadorGeografico: false,
    codigoAgrupadorGeografico: null,
    codigoPais: 35,
    descripcion: 'Centros',
    descripcionPlurales: 'Centros'
  }
];
