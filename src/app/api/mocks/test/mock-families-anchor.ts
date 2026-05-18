import { FamiliasAnclaSummaryResponse, SaveFamilyAnchorResponse } from 'app/api/models/familias.interface';

export const MockFamiliesAnchorSummaryResponse: FamiliasAnclaSummaryResponse = {
  datos: {
    totalItemsCount: 5,
    items: [
      {
        clave: 1,
        codigoFamilia: 20064,
        versionFamilia: 170,
        descripcionFamilia: 'Accesorios Cabello',
        codigoEstructura: 2,
        esFamiliaMMFF: false,
        fechaDesde: '2024-01-01',
        fechaHasta: '2024-12-31'
      },
      {
        clave: 2,
        codigoFamilia: 20002,
        versionFamilia: 170,
        descripcionFamilia: 'Aceites y Vinagres',
        codigoEstructura: 2,
        esFamiliaMMFF: false,
        fechaDesde: '2024-01-01',
        fechaHasta: '2024-12-31'
      },
      {
        clave: 3,
        codigoFamilia: 20003,
        versionFamilia: 170,
        descripcionFamilia: 'Aceitunas y Encurtidos',
        codigoEstructura: 2,
        esFamiliaMMFF: false,
        fechaDesde: '2024-01-01',
        fechaHasta: '2024-12-31'
      },
      {
        clave: 4,
        codigoFamilia: 20058,
        versionFamilia: 170,
        descripcionFamilia: 'Afeitado',
        codigoEstructura: 2,
        esFamiliaMMFF: false,
        fechaDesde: '2024-01-01',
        fechaHasta: '2024-12-31'
      },
      {
        clave: 5,
        codigoFamilia: 321,
        versionFamilia: 22042200,
        descripcionFamilia: 'Isla Helados',
        codigoEstructura: 2,
        esFamiliaMMFF: true,
        fechaDesde: '2024-01-01',
        fechaHasta: '2024-12-31'
      }
    ]
  }
};

export const MockSaveFamilyAnchorResponse: SaveFamilyAnchorResponse = {
  datos: {
    item: {
      codigoFamilia: 20064,
      vesionFamilia: 170,
      codigoEstructura: 2,
      esFamiliaMMFF: false,
      fechaDesde: '2024-01-01',
      fechaHasta: '2024-12-31'
    }
  }
};

// Función helper para generar respuestas dinámicas
export const generateSaveFamilyAnchorResponse = (requestBody: any): SaveFamilyAnchorResponse => {
  return {
    datos: {
      item: {
        codigoFamilia: requestBody?.codigoFamilia || null,
        vesionFamilia: requestBody?.vesionFamilia || null,
        codigoEstructura: requestBody?.codigoEstructura || null,
        esFamiliaMMFF: requestBody?.esFamiliaMMFF || false,
        fechaDesde: requestBody?.fechaDesde || new Date().toISOString().split('T')[0],
        fechaHasta: requestBody?.fechaHasta || new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
      }
    }
  };
};
