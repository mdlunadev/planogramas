import { LogisticVariableDetail, ProductDetail, Tornillo } from 'app/api/models';

export class TornilloDetalle implements ProductDetail {
  codigo: number;
  descripcion: string;
  descripcionCorta?: string | null;
  utd: number;
  imgFile?: string | null;
  altoTornillo: number;
  anchoTornillo: number;
  largoTornillo: number;
  altoCajaExpositora: number | null;
  anchoCajaExpositora: number | null;
  largoCajaExpositora: number | null;
  variablesLogisticas: LogisticVariableDetail[];

  constructor(productoDetalle: ProductDetail, producto: Tornillo) {
    this.codigo = productoDetalle.codigo;
    this.descripcion = producto.descripcion;
    this.descripcionCorta = producto.descripcionCorta;
    this.utd = producto.utd;
    this.imgFile = producto.imgFile;
    this.altoTornillo = productoDetalle.altoTornillo;
    this.anchoTornillo = productoDetalle.anchoTornillo;
    this.largoTornillo = productoDetalle.largoTornillo;
    this.altoCajaExpositora = productoDetalle.altoCajaExpositora;
    this.anchoCajaExpositora = productoDetalle.anchoCajaExpositora;
    this.largoCajaExpositora = productoDetalle.largoCajaExpositora;
    this.variablesLogisticas = productoDetalle.variablesLogisticas;
  }
}
