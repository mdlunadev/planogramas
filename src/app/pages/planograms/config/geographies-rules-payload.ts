export const PAPYLOAD_RULES_PENINSULA = [
  {
    codigo: null,
    id: 'App.model.mantenimientoTallas.geografia.MRegla-1',
    tiposAmbitosInclusion: [
      {
        tipoAmbito: {
          codigo: 1,
          descripcionCorta: ''
        },
        agrupadorGeografico: {
          codigo: 2,
          descripcion: 'Península y Baleares'
        },
        id: 'App.model.mantenimientoTallas.geografia.MTipoInclusion-1',
        esTodo: false,
        codigoTipoAmbito: 1,
        descTipoAmbito: '',
        codigoTipoAgrupador: 2,
        descTipoAgrupador: 'Península y Baleares',
        tipoCombo: '1-2',
        amplitud: -1,
        inclusiones: [
          {
            codigo: null,
            checked: false,
            peninsulaBaleares: {
              codigo: -3,
              nombre: 'Península y Baleares'
            },
            codigoAmbito: -3,
            nombre: 'Península y Baleares',
            id: 'App.model.mantenimientoTallas.geografia.MInclusion-10',
            esTodo: false,
            nombreCompleto: 'Península y Baleares',
            agrupadorGeografico: {
              codigo: 2,
              descripcion: 'Península y Baleares'
            }
          }
        ]
      }
    ]
  }
];

export const PAPYLOAD_RULES_PENINSULA_BALEARES = [
  {
    codigo: null,
    id: 'App.model.mantenimientoTallas.geografia.MRegla-1',
    tiposAmbitosInclusion: [
      {
        tipoAmbito: {
          codigo: 1,
          descripcionCorta: ''
        },
        agrupadorGeografico: {
          codigo: 1,
          descripcion: 'Península'
        },
        id: 'App.model.mantenimientoTallas.geografia.MTipoInclusion-1',
        esTodo: false,
        codigoTipoAmbito: 1,
        descTipoAmbito: '',
        codigoTipoAgrupador: 1,
        descTipoAgrupador: 'Península',
        tipoCombo: '1-1',
        amplitud: -1,
        inclusiones: [
          {
            codigo: null,
            checked: false,
            peninsula: {
              codigo: -2,
              nombre: 'Península'
            },
            codigoAmbito: -2,
            nombre: 'Península',
            id: 'App.model.mantenimientoTallas.geografia.MInclusion-11',
            esTodo: false,
            nombreCompleto: 'Península',
            agrupadorGeografico: {
              codigo: 1,
              descripcion: 'Península'
            }
          }
        ]
      }
    ]
  }
];
