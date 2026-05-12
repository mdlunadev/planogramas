import { Component, Input, OnInit } from '@angular/core';
import { MIconService } from '@mercadona/icons';
import {
  binSvg,
  commonFileDownloadSvg,
  moveBackSvg,
  navigationMenuVerticalBoldSvg,
  paginateFilterPlusSvg,
  pencil1Svg,
  view1Svg
} from '@mercadona/icons/svg';
import { PublicationStatusEnum } from '@pages/planograms/model/publication-status';
import { PlanogramService } from '@pages/planograms/service/planogram.service';
import { PlanogramVersionItem } from 'app/api/models/planograms.interface';

@Component({
  selector: 'app-planogram-version-modal',
  templateUrl: './planogram-version-modal.component.html',
  styleUrls: ['./planogram-version-modal.component.scss']
})
export class PlanogramVersionModalComponent implements OnInit {
  @Input() planogramId: number | null = null;
  @Input() families: string;
  publicationStatus = PublicationStatusEnum;
  isTableStyleFlat = false;
  toggleActions = true;
  displayedColumns: string[] = ['fechaMod', 'descripcion', 'autor', 'comentario', 'estado', 'actions'];
  planogramVersionItem: PlanogramVersionItem[];

  constructor(iconService: MIconService, private planogramService: PlanogramService) {
    iconService.registerIcon(
      paginateFilterPlusSvg,
      pencil1Svg,
      view1Svg,
      moveBackSvg,
      binSvg,
      navigationMenuVerticalBoldSvg,
      commonFileDownloadSvg
    );
  }
  ngOnInit(): void {
    this.getDataVersions(this.planogramId);
  }

  emptyData() {
    this.planogramVersionItem = [];
  }

  getDataVersions = (planogramId: number | null): void => {
    if (planogramId) {
      this.planogramService
        .getPlanogramsVersions(planogramId)
        .subscribe((planogrmasVersions) => (this.planogramVersionItem = planogrmasVersions));
    }
  };
  trackBy = (index: number, item: string) => item;
}
