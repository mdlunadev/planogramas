import { ProductDetailResponse, ProductImgIdResponse } from 'app/api/models/product.interface';

export const MockProductDetailResponse: ProductDetailResponse = {
  datos: {
    codigo: 9004,
    altoTornillo: 15.5,
    anchoTornillo: 8.2,
    largoTornillo: 12.3,
    altoCajaExpositora: 25.0,
    anchoCajaExpositora: 18.5,
    largoCajaExpositora: 30.0,
    variablesLogisticas: [
      {
        codigoVariableLogistica: 0,
        descripcion: 'Caja',
        alto: 25.0,
        ancho: 18.5,
        largo: 30.0,
        unidadesFormato: [12, 24, 48]
      },
      {
        codigoVariableLogistica: 1,
        descripcion: 'Pallet',
        alto: 120.0,
        ancho: 80.0,
        largo: 100.0,
        unidadesFormato: [576, 1152]
      }
    ]
  }
};

// Mock para múltiples productos
export const mockProductDetails: { [key: number]: ProductDetailResponse } = {
  9004: {
    datos: {
      codigo: 9004,
      altoTornillo: 15.5,
      anchoTornillo: 8.2,
      largoTornillo: 12.3,
      altoCajaExpositora: 25.0,
      anchoCajaExpositora: 18.5,
      largoCajaExpositora: 30.0,
      variablesLogisticas: [
        {
          codigoVariableLogistica: 0,
          descripcion: 'Caja',
          alto: 25.0,
          ancho: 18.5,
          largo: 30.0,
          unidadesFormato: [12, 24]
        }
      ]
    }
  },
  9018: {
    datos: {
      codigo: 9018,
      altoTornillo: 18.0,
      anchoTornillo: 10.0,
      largoTornillo: 15.0,
      altoCajaExpositora: 30.0,
      anchoCajaExpositora: 20.0,
      largoCajaExpositora: 35.0,
      variablesLogisticas: [
        {
          codigoVariableLogistica: 0,
          descripcion: 'Caja',
          alto: 30.0,
          ancho: 20.0,
          largo: 35.0,
          unidadesFormato: [8, 16]
        }
      ]
    }
  },
  9031: {
    datos: {
      codigo: 9031,
      altoTornillo: 20.5,
      anchoTornillo: 12.5,
      largoTornillo: 18.0,
      altoCajaExpositora: 35.0,
      anchoCajaExpositora: 25.0,
      largoCajaExpositora: 40.0,
      variablesLogisticas: [
        {
          codigoVariableLogistica: 0,
          descripcion: 'Caja',
          alto: 35.0,
          ancho: 25.0,
          largo: 40.0,
          unidadesFormato: [6, 12, 24]
        }
      ]
    }
  }
};

export const MockProductImageIdResponse: ProductImgIdResponse = {
  data: {
    images: [
      {
        imageId: 'img-9004-main',
        description: 'Imagen principal del producto',
        originalFileSize: 125648,
        productImageArchiveTypeId: 'MAIN',
        productImageSideId: 'FRONT',
        productImageAngleTypeId: 'CENTERED',
        productImageEnvelopeTypeId: 'ISOLATED',
        productImageScopeTypesId: ['CATALOG', 'WEB'],
        productId: '9004',
        productVariantTypeId: 'STANDARD',
        productVariantId: '9004-STD',
        createDate: '2024-01-01T00:00:00Z',
        updateDate: '2024-01-01T00:00:00Z'
      },
      {
        imageId: 'img-9004-thumb',
        description: 'Miniatura del producto',
        originalFileSize: 12564,
        productImageArchiveTypeId: 'THUMBNAIL',
        productImageSideId: 'FRONT',
        productImageAngleTypeId: 'CENTERED',
        productImageEnvelopeTypeId: 'ISOLATED',
        productImageScopeTypesId: ['CATALOG'],
        productId: '9004',
        productVariantTypeId: 'STANDARD',
        productVariantId: '9004-STD',
        createDate: '2024-01-01T00:00:00Z',
        updateDate: '2024-01-01T00:00:00Z'
      }
    ]
  },
  metadata: {
    code: '200',
    description: 'Success'
  }
};

// Mock de imagen base64 simple (1x1 pixel transparente PNG)
export const MockProductImageBase64 = {
  datos: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
};
