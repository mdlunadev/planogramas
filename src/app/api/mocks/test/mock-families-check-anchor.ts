import { FamiliesCheckAnchorResponse } from 'app/api/models/familias.interface';

/**
 * Mock para la respuesta de verificación del ancla de familias.
 * Este mock asegura que las UTD estén calculadas y que no haya anclas distintas,
 * permitiendo continuar con el flujo de creación de planogramas.
 */
export const MockCheckFamiliesAnchorResponse: FamiliesCheckAnchorResponse = {
  datos: {
    // Indica que NO hay familias con anclas diferentes
    anclaDistinta: false,
    // Indica que las UTD YA están calculadas (permite continuar)
    anclaCalculada: true
  }
};
