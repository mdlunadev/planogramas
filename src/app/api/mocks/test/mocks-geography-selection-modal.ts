import { AdvanceListGeographicLimit, GeographicScope } from "@pages/planograms/model";

export const geographyRuleSelectedWithoutData = {
  codigo: null,
  tipoAmbitoInclusiones: [],
  tipoAmbitoExclusiones: []
};

export const geographyRuleSelected = {
  codigo: null,
  tiposAmbitosInclusion: [
    {
      esTodo: false,
      codigoAmbito: 2,
      codigoOrdenAmbito: 3,
      agrupadorGeografico: {codigo: null, descripcion: null},
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          nombre: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tiposAmbitosExclusion: [
    {
      esTodo: false,
      codigoAmbito: 4,
      codigoOrdenAmbito: 4,
      agrupadorGeografico: {codigo: null, descripcion: null},
      descripcion: 'Provincia',
      descripcionCorta: 'Provincia',
      exclusiones: [
        {
          codigoExclusion: null,
          codigo: 34,
          nombre: 'Palencia'
        }
      ]
    }
  ]
};

export const geographyRuleSelectedforGetPayloadByType = {
  codigo: null,
  tipoAmbitoInclusiones: [
    {
      esTodo: false,
      codigo: 1,
      codigoOrdenAmbito: 3,
      agrupadorGeografico: null,
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          descripcion: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tipoAmbitoExclusiones: []
};

export const geographyRuleSelectedforSameCode = {
  codigo: null,
  tipoAmbitoInclusiones: [
    {
      esTodo: false,
      codigo: 4,
      codigoOrdenAmbito: 3,
      agrupadorGeografico: null,
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          descripcion: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tipoAmbitoExclusiones: []
};

export const geographyRuleSelectedforDiferentCode = {
  codigo: null,
  tipoAmbitoInclusiones: [
    {
      esTodo: false,
      codigo: 4,
      codigoOrdenAmbito: 10,
      agrupadorGeografico: null,
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          descripcion: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tipoAmbitoExclusiones: []
};

export const geographyRuleSelectedProvincias = {
  codigo: null,
  tiposAmbitosInclusion: [
    {
      esTodo: false,
      codigoAmbito: 2,
      codigoOrdenAmbito: 3,
      agrupadorGeografico: {codigo: null, descripcion: null},
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          nombre: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tiposAmbitosExclusion: [
    {
      esTodo: false,
      codigoAmbito: 4,
      codigoOrdenAmbito: 4,
      agrupadorGeografico: {codigo: null, descripcion: null},
      descripcion: 'Provincia',
      descripcionCorta: 'Provincia',
      exclusiones: [
        {
          codigoExclusion: null,
          codigo: 34,
          nombre: 'Palencia'
        }
      ]
    }
  ]
};

export const geographyRuleSelectedBloque= {
  codigo: null,
  tipoAmbitoInclusiones: [
    {
      esTodo: false,
      codigo: 2,
      codigoOrdenAmbito: 5,
      agrupadorGeografico: null,
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          descripcion: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tipoAmbitoExclusiones: [
    {
      esTodo: false,
      codigo: 4,
      codigoOrdenAmbito: 4,
      agrupadorGeografico: null,
      descripcion: 'Provincia',
      descripcionCorta: 'Provincia',
      exclusiones: [
        {
          codigoExclusion: null,
          codigo: 34,
          nombre: 'Palencia'
        }
      ]
    }
  ]
};

export const geographyRuleSelectedZona= {
  codigo: null,
  tipoAmbitoInclusiones: [
    {
      esTodo: false,
      codigo: 2,
      codigoOrdenAmbito: 6,
      agrupadorGeografico: null,
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          descripcion: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tipoAmbitoExclusiones: [
    {
      esTodo: false,
      codigo: 4,
      codigoOrdenAmbito: 4,
      agrupadorGeografico: null,
      descripcion: 'Provincia',
      descripcionCorta: 'Provincia',
      exclusiones: [
        {
          codigoExclusion: null,
          codigo: 34,
          nombre: 'Palencia'
        }
      ]
    }
  ]
};

export const geographyRuleSelectedCentros = {
  codigo: null,
  tipoAmbitoInclusiones: [
    {
      esTodo: false,
      codigo: 2,
      codigoOrdenAmbito: 7,
      agrupadorGeografico: null,
      descripcion: 'Comunidad Autónoma',
      descripcionCorta: 'Comunidad Autónoma',
      inclusiones: [
        {
          codigoInclusion: null,
          codigo: 7,
          descripcion: 'Castilla Y Leon'
        }
      ]
    }
  ],
  tipoAmbitoExclusiones: [
    {
      esTodo: false,
      codigo: 4,
      codigoOrdenAmbito: 4,
      agrupadorGeografico: null,
      descripcion: 'Provincia',
      descripcionCorta: 'Provincia',
      exclusiones: [
        {
          codigoExclusion: null,
          codigo: 34,
          nombre: 'Palencia'
        }
      ]
    }
  ]
};

export const geographyRules = [
  {
    codigo: null,
    tipoAmbitoInclusiones: [
      {
        esTodo: false,
        codigo: 2,
        codigoOrdenAmbito: 3,
        agrupadorGeografico: {codigo: null, descripcion: null},
        descripcion: 'Comunidad Autónoma',
        descripcionCorta: 'Comunidad Autónoma',
        inclusiones: [
          {
            codigoInclusion: null,
            codigo: 7,
            descripcion: 'Castilla Y Leon'
          }
        ]
      }
    ],
    tipoAmbitoExclusiones: [
      {
        esTodo: false,
        codigo: 4,
        codigoOrdenAmbito: 4,
        agrupadorGeografico: {codigo: null, descripcion: null},
        descripcion: 'Provincia',
        descripcionCorta: 'Provincia',
        exclusiones: [
          {
            codigoExclusion: null,
            codigo: 34,
            nombre: 'Palencia'
          }
        ]
      }
    ]
  }
];

export const geographicScope: GeographicScope = {
  codigoOrdenAmbito: 3,
  codigoTipoAmbito: 2,
  esAgrupadorGeografico: false,
  codigoAgrupadorGeografico: null,
  codigoPais: 34,
  descripcion: "Comunidad Autónoma",
  descripcionPlurales: "Comunidades Autónomas"
}

export const geographicScopeAgrupador: GeographicScope = {
  codigoOrdenAmbito: 3,
  codigoTipoAmbito: 2,
  esAgrupadorGeografico: true,
  codigoAgrupadorGeografico: null,
  codigoPais: 34,
  descripcion: "Comunidad Autónoma",
  descripcionPlurales: "Comunidades Autónomas"
}

export const CommunitiesMockResponse: AdvanceListGeographicLimit[] = [
  {
      "codigoTipoAmbito": 1,
      "esAgrupadorGeografico": false,
      "agrupadorGeografico": null,
      "checked": false,
      "descripcion": "Andalucia",
      "codigoOrderAmbito": 1
  }
]

export const inclusionEditable = true;
export const action = 5;
export const ruleIndex = 0;
export const exclusionIndex = 0;

