import { BaseModulo } from 'app/api/models';
import { RackType } from './rack-support-type';

export interface RacksListResponse {
  datos: {
    totalItemsCount: number;
    items: RackListItem[];
  };
}
export interface RackListItem {
  codigo: RackType;
  esEntero: boolean;
  esPaletizado: boolean;
  numeroEspacio: number;
  descripcionCorta: string;
  descripcionLarga: string;
  bases: BaseModulo[] | null;
}
