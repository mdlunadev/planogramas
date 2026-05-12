/* tslint:disable */
/* eslint-disable */


export interface SalesDetailRequestParams {
    input: InputConsultaVentas;
    fechas: string[];
}

/**
 * Datos de entrada para la consulta de ventas, desde la ventana de Detalle Venta.
 */
export interface InputConsultaVentas {

  /**
   * Identificador del usuario que invoca al servicio, sin incluir el dominio.
   */
  codigoUsuarioCreacion: string;
  datos: {

    /**
     * Código de la tienda para la que se solicita la información de ventas.
     */
    'codigoCentro': number;

    /**
     * Fecha desde donde obtener las ventas (el día del mes es irrelevante, con formato yyyy-MM-dd).
     */
    'fechaDesde': string;

    /**
     * Fecha hasta donde obtener las ventas (el día del mes es irrelevante, con formato yyyy-MM-dd).
     */
    'fechaHasta': string;

    /**
     * Indica si se quieren mostrar información por salida (1) o por centro (2).
     */
    'tipoEstudio': number;

    /**
     * Código de salida, valor 1, 2, 3 si el tipoEstudio es 2, en caso contrario no se informa en la entrada.
     */
    'codigoSalida'?: 1 | 2 | 3;
    };

  /**
   * Locale del usuario que invoca al servicio.
   */
  locale: string;
}



/**
 * Datos de respuesta correcta para la consulta de ventas de un centro, desde la ventana de Detalle Venta.
 */
export interface OutputConsultaVentas {
  datos: {

/**
 * Lista con los datos de las ventas por mes y salidas.
 */
'ventaMes': Array<OutputConsultaVentasVentaMes>;

/**
 * Lista con los datos de las ventas totales por salida.
 */
'ventaTotal': Array<OutputConsultaVentasVentaTotal>;

/**
 * Importe venta media para todo el periodo considerado.
 */
'ventaMedia': number;

/**
 * Importe venta maxima para todo el periodo considerado.
 */
'ventaMaxima': number;
};
}

/**
 * Datos de respuesta correcta de Ventas Totales por salidas para la pantalla Detalle Venta.
 */
export interface OutputConsultaVentasVentaTotal {

  /**
   * Código de la salida (1, 2, 3, o -1, -1 indica agrupación a nivel centro).
   */
  codigoSalida: -1 | 1 | 2 | 3;

  /**
   * Importe venta total para todo el periodo considerado.
   */
  ventaTotal: number;
}

/**
 * Datos de respuesta correcta del detalle de Ventas.
 */
export interface OutputConsultaVentasVentaMes {

  /**
   * Fecha mes (con formato yyyy-MM-dd), el dia es irrelevante.
   */
  fecha: string;

  /**
   * Lista con la información de ventas para una salida y fecha
   */
  listaSalidas: Array<OutputConsultaVentasVentaMesSalida>;
}



/**
 * Datos de respuesta correcta del detalle de Ventas.
 */
 export interface OutputConsultaVentasVentaMesSalida {

  /**
   * Salida a la que se refieren los datos de ventas, si el tipoEstudio es 2 (por centro). En caso contrario no se informa en la entrada.
   */
  codigoSalida?: -1 | 1 | 2 | 3;

  /**
   * Indicador de si el mes tiene venta atípica (1 si tiene, 0 no).
   */
  marcaVentaAtipica: 0 | 1;

  /**
   * Porcentaje de variación del mes respecto al mes del año anterior
   */
  variacionVentas: number;

  /**
   * Importe de la venta en el mes.
   */
  ventaMes: number;
}
