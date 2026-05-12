import { PlanogramaResponse } from 'app/api/models';

export const PLANOGRAMA: PlanogramaResponse = {
  "datos": {
  "codigo": 0,
  "version": 0,
  "estado": "B",
  "esOchoAsterisco": false,
  "numeroModulos": 0,
  "descripcion": '',
  "codigoTalla": null,
  "codigoVersionParrilla": null,
  "geografia": "Todas las Comunidades Autónomas ",
  "comentarios": null,
  "tipo": {
    "codigo": 1,
    "descripcion": "Normal"
  },
  "familias": [
    {
        "clave": 2321,
        "codigoFamilia": 321,
        "versionFamilia": 22042200,
        "descripcionFamilia": "Isla Helados",
        "esFamiliaBorrada": false,
        "esFamiliaMMFF": true,
        "codigoImagenFamilia": null,
        "estructura": {
            "codigoEstructura": 2,
            "numOrdenEstructura": 1,
            "descripcionEstructura": "ESPAÑA RET",
            "descripcionCortaEstructura": "RET",
            "localeEstructura": "es_ES"
        }
    }
  ],
  "reglas": [
    {
      "codigo": 3,
      "tiposAmbitosInclusion": [
        {
          "codigoAmbito": 2,
          "descripcion": "Comunidades Autónomas",
          "descripcionCorta": "Coumunidad",
          "agrupadorGeografico": null,
          "esTodo": true,
          "inclusiones": [
            {
              "codigo": 0,
              "codigoInclusion": null,
              "nombre": "Todas"
            }
          ]
        }
      ],
      "tiposAmbitosExclusion": null
    }
  ],
  "modulos": []
}
}
