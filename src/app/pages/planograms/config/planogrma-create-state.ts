export enum PlanogramCreateStateEnum {
  CREATE = 1,
  EDIT = 2,
  EDIT_CONFIG = 3,
  DOUBLE = 4
}

export declare type PlanogramCreateStateType =
  | PlanogramCreateStateEnum.CREATE
  | PlanogramCreateStateEnum.EDIT
  | PlanogramCreateStateEnum.EDIT_CONFIG
  | PlanogramCreateStateEnum.DOUBLE;
