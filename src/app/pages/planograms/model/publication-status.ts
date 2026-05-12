export enum PublicationStatusEnum {
  PUBLISHED = 'P',
  PUBLISHED_CHANGE = 'M',
  DRAFT = 'B',
  HISTORICAL = 'H',
  HISTORICAL_CHANGE = 'C',
  PREVIOUS_VERSIONS = 'V'
}
export declare type PublicationStatusType =
  | PublicationStatusEnum.PUBLISHED
  | PublicationStatusEnum.PUBLISHED_CHANGE
  | PublicationStatusEnum.DRAFT
  | PublicationStatusEnum.HISTORICAL
  | PublicationStatusEnum.HISTORICAL_CHANGE
  | PublicationStatusEnum.PREVIOUS_VERSIONS;
