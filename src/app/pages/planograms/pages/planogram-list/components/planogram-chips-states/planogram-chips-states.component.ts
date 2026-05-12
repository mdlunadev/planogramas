import { Component, Input } from '@angular/core';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model';

@Component({
  selector: 'app-planogram-chips-states',
  templateUrl: './planogram-chips-states.component.html',
  styleUrls: ['./planogram-chips-states.component.scss']
})
export class PlanogramChipsStatesComponent {
  @Input() state: PublicationStatusType;
  @Input() isTableView: boolean = false;
  publicationStatusEnum = PublicationStatusEnum;

  constructor() {}
}
