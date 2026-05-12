import { Agujeros, CalculatedBase, Comentario, Libre, Modulo, Posiciones, TipoModulo } from ".";
import { RackState } from "./planograms.interface";

export class CreateAgujeros {
  codigo: number | null;
  numeroColgadores: number | null;
  numeroOrdenAgujero?: number;
  esBase: boolean;
  esBalda412: boolean;
  esInclinada: boolean;
  esFuerza: boolean;
  colorBalda: string;
  libres: Libre[] | null;
  descripcion: string;
  comentarios: Comentario[];
  posiciones: Posiciones[]

  constructor(item: Agujeros) {
    this.codigo = item.codigo;
    this.numeroOrdenAgujero = item.numeroOrdenAgujero;
    this.esBase = item.esBase;
    this.esBalda412 = item.esBalda412;
    this.esInclinada = item.esInclinada;
    this.esFuerza = item.esFuerza;
    this.colorBalda = item.colorBalda;
    this.descripcion = item.descripcion;
    this.libres = item.libres || [{
      codigo:null,
      numeroOrdenTipo: 1,
      descripcion: '',
      numeroAgujeros: 0,
      esCentimetros: false,
      numeroCentimetros: null
    }];
    this.comentarios = item.comentarios;
    this.posiciones = item.posiciones;
  }
}

export class CreateModule {
  codigo: number | null;
  numeroOrden: number;
  comentarios: Comentario[];
  comentariosBase: Comentario[];
  tipo: TipoModulo;
  configuracion: {
    codigo: number;
    descripcion: string;
  };
  agujeros: Agujeros[];
  baseConfiguration: CalculatedBase;
  libresConfig: {
    header:{ id: number; name: string }[]
    enCentimetros: boolean;
    multiple: boolean;
  }
  widthState:RackState


  constructor(item: Modulo) {
    this.codigo = item.codigo;
    this.numeroOrden = item.numeroOrden;
    this.comentarios = item.comentarios;
    this.comentariosBase = item.comentariosBase;
    this.tipo = item.tipo;
    this.configuracion = item.configuracion;
    this.agujeros = item.agujeros;
    this.libresConfig = item.libresConfig;
    this.widthState = item.widthState
  }
}
