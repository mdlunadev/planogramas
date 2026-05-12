export enum PlanogramRoleEnum {
  MANAGER = 'CETP_GESTOR_PLANOGRAMAS',
  EXECUTOR = 'CETP_EJECUTOR_PLANOGRAMAS',
  READER = 'CETP_LECTOR_PLANOGRAMAS',
  NOT_ALLOWED = 'NOT_ALLOWED'
}

export enum OperationGroup {
  CETP_GESTOR_PLANOGRAMAS = 'CETP GO Gestor Planogramas',
  CETP_EJECUTOR_PLANOGRAMAS = 'CETP GO Ejecutor Planogramas',
  CETP_LECTOR_PLANOGRAMAS = 'CETP GO Lector Planogramas'
}

export declare type PlanogramRoleType =
  | PlanogramRoleEnum.MANAGER
  | PlanogramRoleEnum.EXECUTOR
  | PlanogramRoleEnum.READER
  | PlanogramRoleEnum.NOT_ALLOWED;

export declare type OperationGroupType =
  | OperationGroup.CETP_GESTOR_PLANOGRAMAS
  | OperationGroup.CETP_EJECUTOR_PLANOGRAMAS
  | OperationGroup.CETP_LECTOR_PLANOGRAMAS;
