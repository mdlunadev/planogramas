import { ProductDetailResponse } from "app/api/models/product.interface";

export const MockResponseProductDetailResponse: ProductDetailResponse = {
  "datos": {
    "codigo": 9004,
    "altoTornillo": 4,
    "anchoTornillo": 5,
    "largoTornillo": 5,
    "altoCajaExpositora": 10,
    "anchoCajaExpositora": 10,
    "largoCajaExpositora": 12,
    "variablesLogisticas": [
      {
        "codigoVariableLogistica": 0,
        "descripcion": "Caja",
        "alto": 30,
        "ancho": 30,
        "largo": 30,
        "unidadesFormato": [10]
      },
      {
        "codigoVariableLogistica": 2,
        "descripcion": "Caja",
        "alto": 120,
        "ancho": 120,
        "largo": 100,
        "unidadesFormato": [100, 120]
      }
    ]
  }
}

