import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MChipColor, MChipType } from '@mercadona/components/chip';
import { ConversionPlanogramEnum, ConversionPlanogramType } from '@pages/planograms/config/conversion-planogram-type';
import { PublicationStatusType } from '@pages/planograms/model';

export interface PublicationStatus {
  codigo: PublicationStatusType;
  name: string;
  color: MChipColor;
  chipType: MChipType;
}
@Component({
  selector: 'app-new-planogram-header',
  templateUrl: './new-planogram-header.component.html',
  styleUrls: ['./new-planogram-header.component.scss']
})
export class NewPlanogramHeaderComponent {
  @Output() goToAddInfo = new EventEmitter<void>();

  @Input() structursName: string;
  @Input() conversionName: string;
  @Input() typeEightStore: boolean;
  @Input() familiesName: string;
  @Input() publicationStatus: PublicationStatus;
  @Input() planogramConversionType: ConversionPlanogramType;
  @Input() geographicRuleName: string;
  conversionPlanogramEnum = ConversionPlanogramEnum;
  constructor() {}
}
