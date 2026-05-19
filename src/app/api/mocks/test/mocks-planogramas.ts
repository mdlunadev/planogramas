import { PlanogramsSummaryResponse } from "app/api/models";
import { PublicationStatusEnum } from "app/pages/planograms/model/publication-status";

export const MocksPlanogramas: PlanogramsSummaryResponse =  {
  datos: {
    totalItemsCount: 2,
    items: [
      {
        numeroModulos: 9,
        planogramas: [
          {
            codigo: 1,
            numeroModulos: 9,
            familias: [{
              clave:1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Plásticos Limpieza, Palos y Escobas",
              descripcionFamiliaOriginal: "Plásticos Limpieza, Palos y Escobas",
              esFamiliaBorrada: true,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }, {
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Otras familia",
              descripcionFamiliaOriginal: "Otras familia",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunidades Autónomas de: Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.DRAFT,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 2,
            numeroModulos: 9,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Plásticos Limpieza, Palos y Escobas",
              descripcionFamiliaOriginal: "Plásticos Limpieza, Palos y Escobas",
              esFamiliaBorrada: true,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunidades Autónomas de: Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.PUBLISHED,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
        ]
      },
      {
        numeroModulos: 10,
        planogramas: [
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Aceitunas y encurtidos",
              descripcionFamiliaOriginal: "Aceitunas y encurtidos",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.PUBLISHED_CHANGE,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Azúcar y endulzantes",
              descripcionFamiliaOriginal: "Azúcar y endulzantes",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunidades Autónomas de: Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.HISTORICAL,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 2,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: " Cafés, Cacaos y Solubles",
              descripcionFamiliaOriginal: " Cafés, Cacaos y Solubles",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunitat Valenciana y Comunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.PUBLISHED_CHANGE,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Plásticos Limpieza, Palos y Escobas",
              descripcionFamiliaOriginal: "Plásticos Limpieza, Palos y Escobas",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.PUBLISHED,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Aguas",
              descripcionFamiliaOriginal: "Aguas",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Catalunya, Comunidad De Madrid y Comunidades Autónomas de: Andalucía, Extremadura",
            estado: "P" as PublicationStatusEnum,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Plásticos Limpieza, Palos y Escobas",
              descripcionFamiliaOriginal: "Plásticos Limpieza, Palos y Escobas",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunidades Autónomas de: Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.PUBLISHED,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Afeitado",
              descripcionFamiliaOriginal: "Afeitado",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunidad De Madrid",
            estado: PublicationStatusEnum.PUBLISHED,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          },
          {
            codigo: 1,
            numeroModulos: 10,
            familias: [{
              clave: 1,
              codigoFamilia: 15,
              versionFamilia: 15,
              descripcionFamilia: "Plásticos Limpieza, Palos y Escobas",
              descripcionFamiliaOriginal: "Plásticos Limpieza, Palos y Escobas",
              esFamiliaBorrada: false,
              esFamiliaMMFF: true,
              codigoImagenFamilia: 15,
              estructura: {
                codigoEstructura: 15,
                numOrdenEstructura: 2,
                descripcionEstructura: "ESPAÑA RET",
                descripcionCortaEstructura: "RET",
                localeEstructura: "es_ES"
              }
            }],
            geografia: "Comunidades Autónomas de: Catalunya, Comunidad De Madrid, Comunitat Valenciana\n y \nComunidades Autónomas de: Andalucía, Extremadura",
            estado: PublicationStatusEnum.PUBLISHED,
            otrasVersiones: true,
            fecha: "2021-12-02",
            usuario: "Alicia García"
          }
        ]
      }
    ]

  }
}


export const DragAndDropPlanogramas = [
  [
    {
      id: 'estanteria-1 Modulo1',
      logistica: 1,
      agujeros: 5,
      productlist:
        [
          { code: 63556, name: 'PIZZA PEPPERONI', description: '410 GR HACENDADO', image: 'https://d2ohdpvxj0yo9f.cloudfront.net/products/pi/pizza-fresca-con-pepperonni-mas-picante-de-mercadona-1588726599_m.jpg' },
          { code: 63631, name: 'PIZZA RÚSTICA POLLO', description: '420 GR HACENDADO', image: 'https://a0.soysuper.com/943cd5627089a0e57b29f2cc7e0e2b93.1500.0.0.0.wmark.978c3f0e.jpg' },
        ]
    },
    {
      id: 'estanteria-2 Modulo1',
      logistica: 1,
      agujeros: 8,
      productlist: [
        { code: 63581, name: 'PIZZA JAMÓN Y QUESO', description: '415 GR HACENDADO', image: 'https://d2ohdpvxj0yo9f.cloudfront.net/products/pi/pizza-de-jamon-york-queso-con-perlas-de-mozarella-de-mercadona-1603157700_m.jpg' },
        { code: 63580, name: 'PIZZA 4 QUESOS', description: '410 GR HACENDADO', image: 'https://a1.soysuper.com/868b994e8397f4dfefcb3946822fbf00.1500.0.0.0.wmark.ad7025e6.jpg' },
      ],
    },
    {
      id: 'estanteria-3 Modulo1',
      logistica: 1,
      agujeros: 10,
      productlist: [
        { code: 63613, name: 'PIZZA BARBACOA CON BACON', description: '415 GR HACENDADO', image: 'https://cdn.deliberry.com/images/449921/resize/600/600/3.jpg' },
        { code: 63627, name: 'PIZZA JAMÓN QUESO', description: '600 GR HACENDADO', image: 'https://a1.soysuper.com/fa566c5eecb2dd8dd83ab22089a291b3.1500.0.0.0.wmark.32aa152e.jpg' },
      ],


    },
    {
      id: 'estanteria-4 Modulo1',
      logistica: 1,
      agujeros: 8,
      productlist: [
        { code: 63632, name: 'PIZZA CARBONARA', description: '600 GR HACENDADO', image: 'https://a0.soysuper.com/eb3f7d4339dbd6e5f6ebe6a8904d9491.1500.0.0.0.wmark.a51132e0.jpg' },
        { code: 63628, name: 'PIZZA 4 QUESOS FAMILIAR', description: '580 GR HACENDADO', image: 'https://a0.soysuper.com/eb3f7d4339dbd6e5f6ebe6a8904d9491.1500.0.0.0.wmark.a51132e0.jpg' },
        { code: 63629, name: 'PIZZA BARBACOA', description: '600 GR HACENDADO', image: 'https://a0.soysuper.com/fdd27c669587f6c29e88b0c4b0d2485b.1500.0.0.0.wmark.5ef5d542.jpg' },
      ],
    },
  ],
  [
    {
      id: 'estanteria-1 Modulo2',
      logistica: 2,
      agujeros: 5,
      productlist: [
        { code: 63632, name: 'PIZZA CARBONARA', description: '600 GR HACENDADO', image: 'https://a0.soysuper.com/eb3f7d4339dbd6e5f6ebe6a8904d9491.1500.0.0.0.wmark.a51132e0.jpg' },
        { code: 63628, name: 'PIZZA 4 QUESOS FAMILIAR', description: '580 GR HACENDADO', image: 'https://a0.soysuper.com/eb3f7d4339dbd6e5f6ebe6a8904d9491.1500.0.0.0.wmark.a51132e0.jpg' },
        { code: 63629, name: 'PIZZA BARBACOA', description: '600 GR HACENDADO', image: 'https://a0.soysuper.com/fdd27c669587f6c29e88b0c4b0d2485b.1500.0.0.0.wmark.5ef5d542.jpg' },
      ]
    },
    {
      id: 'estanteria-2 Modulo2',
      logistica: 2,
      agujeros: 10,
      productlist: [
        { code: 63632, name: 'PIZZA CARBONARA', description: '600 GR HACENDADO', image: 'https://a0.soysuper.com/eb3f7d4339dbd6e5f6ebe6a8904d9491.1500.0.0.0.wmark.a51132e0.jpg' },
        { code: 63628, name: 'PIZZA 4 QUESOS FAMILIAR', description: '580 GR HACENDADO', image: 'https://a0.soysuper.com/eb3f7d4339dbd6e5f6ebe6a8904d9491.1500.0.0.0.wmark.a51132e0.jpg' },
        { code: 63629, name: 'PIZZA BARBACOA', description: '600 GR HACENDADO', image: 'https://a0.soysuper.com/fdd27c669587f6c29e88b0c4b0d2485b.1500.0.0.0.wmark.5ef5d542.jpg' },
      ]
    },
  ],
];

export const MocksPlanogramVersion = {
  datos: {
    totalItemsCount: 5,
    items: [{
      version: 1,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana, esto es una parrafada para que se concidere el elipsis, "en un lugar de la mancha de cuyo nombre no quiero acordarme".',
      usuarioCreacion: 'Malvamor',
      cambios: ['Se eliminaron 3 módulos', 'Cambio de Geografía', 'Esto es una parrafada para que se concidere el elipsis, "en un lugar de la mancha de cuyo nombre no quiero acordarme".'],
      esVersionActual: true,
      estado: PublicationStatusEnum.DRAFT
    },
    {
      version: 2,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Se añade 1 módulos', 'Cambio de Geografía', 'Incluidos nuevos agujero.'],
      esVersionActual: false,
      estado: 'P'
    },
    {
      version: 3,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Se añade 1 módulos', 'Cambio de Geografía'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 4,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 5,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 6,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 7,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 8,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 9,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    {
      version: 10,
      fechaCreacion: '2021-12-02',
      comentario: 'Cambio a Comunidad Valenciana',
      usuarioCreacion: 'Malvamor',
      cambios: ['Cambio de geografía', 'Incluidos nuevos agujeros.'],
      esVersionActual: false,
      estado: 'V'
    },
    ]
  }
}

export const MockPlanogramConversionTypesResponse = {
  datos: {
    totalItemsCount: 3,
    items: [
      {
        codigo: 1,
        descripcion: "Normal"
      },
      {
        codigo: 2,
        descripcion: "Estantes Elevados"
      },
      {
        codigo: 3,
        descripcion: "Módulos Bajos"
      }
    ]
  }
}
