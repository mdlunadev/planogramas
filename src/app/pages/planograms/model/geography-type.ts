export enum GeographicActionEnum {
  CLOSE = 1,
  INCLUSION_ADD = 2,
  EXCLUSION_ADD = 3,
  INCLUSION_EDIT = 4,
  EXCLUSION_EDIT = 5
}

export type GeographicActionType =
  | GeographicActionEnum.CLOSE
  | GeographicActionEnum.INCLUSION_ADD
  | GeographicActionEnum.EXCLUSION_ADD
  | GeographicActionEnum.INCLUSION_EDIT
  | GeographicActionEnum.EXCLUSION_EDIT;
