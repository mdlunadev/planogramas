export enum RackStateEnum {
  EMPTY = 1,
  FURNITURE = 2,
  BIG_FURNITURE = 3,
  SCREW = 4,
  BIG_FURNITURE_SCREW = 5,
  FULL = 6
}

export type RackStateType =
  | RackStateEnum.EMPTY
  | RackStateEnum.FURNITURE
  | RackStateEnum.BIG_FURNITURE
  | RackStateEnum.SCREW
  | RackStateEnum.BIG_FURNITURE_SCREW
  | RackStateEnum.FULL;

export const RACK_STATE = [
  {
    state: RackStateEnum.EMPTY,
    class: 'drop-container-modules__items--empty'
  },
  {
    state: RackStateEnum.FURNITURE,
    class: 'drop-container-modules__items--furniture'
  },
  {
    state: RackStateEnum.BIG_FURNITURE,
    class: 'drop-container-modules__items--big-furniture'
  },
  {
    state: RackStateEnum.BIG_FURNITURE_SCREW,
    class: 'drop-container-modules__items--big-furniture--screw'
  },
  {
    state: RackStateEnum.SCREW,
    class: 'drop-container-modules__items--screw'
  },
  {
    state: RackStateEnum.FULL,
    class: 'drop-container-modules__items--full'
  }
];
