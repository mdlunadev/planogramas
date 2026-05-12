import { MIconType } from '@mercadona/icons';
import { PlanogramRoleEnum, PlanogramRoleType } from '../config/planogram-role';

export interface PlanogramActionMenu {
  codigo: PlanogramActionMenuType;
  nombre: string;
  accionOk: string;
  icon: MIconType;
  role: PlanogramRoleType[];
}

export enum PlanogramActionMenuEnum {
  EDIT = 1,
  DOUBLE = 2,
  PUBLISH = 3,
  UNPUBLISH = 4,
  RESTORE = 5,
  DELETE = 6
}
export type PlanogramActionMenuType =
  | PlanogramActionMenuEnum.EDIT
  | PlanogramActionMenuEnum.DOUBLE
  | PlanogramActionMenuEnum.PUBLISH
  | PlanogramActionMenuEnum.UNPUBLISH
  | PlanogramActionMenuEnum.RESTORE
  | PlanogramActionMenuEnum.DELETE;

export const PLANOGRAM_ACTION_MENU: PlanogramActionMenu[] = [
  {
    codigo: PlanogramActionMenuEnum.EDIT,
    nombre: 'Editar',
    accionOk: 'editado',
    icon: 'pencil1Svg' as MIconType,
    role: [PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR]
  },
  {
    codigo: PlanogramActionMenuEnum.DOUBLE,
    nombre: 'Duplicar',
    accionOk: 'duplicado',
    icon: 'commonFileDouble2Svg' as MIconType,
    role: [PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR]
  },
  {
    codigo: PlanogramActionMenuEnum.PUBLISH,
    nombre: 'Publicar',
    accionOk: 'publicado',
    icon: 'checkCircle1Svg' as MIconType,
    role: [PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR]
  },
  {
    codigo: PlanogramActionMenuEnum.UNPUBLISH,
    nombre: 'Despublicar',
    accionOk: 'depublicado',
    icon: 'delete1Svg' as MIconType,
    role: [PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR]
  },
  {
    codigo: PlanogramActionMenuEnum.RESTORE,
    nombre: 'Restaurar',
    accionOk: 'restaurado',
    icon: 'redoSvg' as MIconType,
    role: [PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR]
  },
  {
    codigo: PlanogramActionMenuEnum.DELETE,
    nombre: 'Eliminar',
    accionOk: 'eliminado',
    icon: 'binSvg' as MIconType,
    role: [PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR]
  }
];
