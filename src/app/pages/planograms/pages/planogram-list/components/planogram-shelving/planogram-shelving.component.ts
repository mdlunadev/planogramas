import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import {
  FamiliasSummary,
  PlanogramsSummary,
  PlanogramsSummaryItem,
  PlanogramsSummaryItemGroupBy
} from 'app/api/models';
import {
  PLANOGRAM_ACTION_MENU,
  PlanogramActionMenu,
  PlanogramActionMenuEnum,
  PlanogramActionMenuType
} from '@pages/planograms/model';
import { PlanogramRoleEnum, PlanogramRoleType } from '@pages/planograms/config/planogram-role';
import { PublicationStatusEnum, PublicationStatusType } from '@pages/planograms/model/publication-status';
import {
  binSvg,
  checkCircle1Svg,
  commonFileDouble2Svg,
  cursorSelectFrameSvg,
  delete1Svg,
  navigationMenuVerticalBoldSvg,
  pencil1Svg,
  redoSvg,
  removeBoldSvg
} from '@mercadona/icons/svg';

import { AuthenticationService } from 'app/core/service/auth/autentication.service';
import { PrintService } from 'app/core/service/download/print.service';
import { take } from 'rxjs/operators';
import { MIconService } from '@mercadona/icons';

@Component({
  selector: 'app-planogram-shelving',
  templateUrl: './planogram-shelving.component.html',
  styleUrls: ['./planogram-shelving.component.scss']
})
export class PlanogramShelvingComponent implements OnInit, OnChanges {
  @Input() planograms: PlanogramsSummary[] = [];
  @Output() dialagoContextMenuAction = new EventEmitter<{
    action: PlanogramActionMenuType;
    planogram: PlanogramsSummaryItem;
  }>();
  @Output() dialogVersiones = new EventEmitter<PlanogramsSummaryItem>();
  publicationStatusEnum = PublicationStatusEnum;
  planogramActionMenu: PlanogramActionMenu[] = [];
  planogramActionMenuEnum = PlanogramActionMenuEnum;
  codPlanograma: number;
  familias: FamiliasSummary[];

  role: PlanogramRoleType;
  roleList = PlanogramRoleEnum;
  planogramsGroupByList: PlanogramsSummaryItemGroupBy[];
  constructor(
    mIconService: MIconService,
    private authService: AuthenticationService,
    private printService: PrintService
  ) {
    mIconService.registerIcon(
      navigationMenuVerticalBoldSvg,
      binSvg,
      checkCircle1Svg,
      delete1Svg,
      redoSvg,
      commonFileDouble2Svg,
      pencil1Svg,
      removeBoldSvg,
      cursorSelectFrameSvg
    );
  }

  ngOnInit() {
    this.loadPlanogramCards();
    this.authService.role$.pipe(take(1)).subscribe((role) => {
      this.role = role as PlanogramRoleType;
      this.planogramActionMenu = PLANOGRAM_ACTION_MENU.filter((f) => f.role.includes(this.role));
    });
  }
  ngOnChanges(): void {
    this.loadPlanogramCards();
  }

  loadPlanogramCards() {
    this.planogramsGroupByList = this.planograms.map((p) => ({
      numeroModulos: p.numeroModulos,
      planogramas: this.groupByState(p.planogramas)
    }));
  }

  groupByState = (planogramas: PlanogramsSummaryItem[]) => {
    const distincState = [...new Map(planogramas.map((item) => [item.estado, item])).values()];
    const rs: { estado: PublicationStatusType; items: PlanogramsSummaryItem[] }[] = [];
    distincState.forEach((e) => {
      rs.push({ estado: e.estado as PublicationStatusType, items: planogramas.filter((f) => f.estado === e.estado) });
    });
    return rs;
  };

  handleBtnStopPropagation = ($event: MouseEvent) => {
    $event.stopPropagation();
  };

  clickOnPlanogram(planogram: PlanogramsSummaryItem) {
    if ([PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR].includes(this.role)) {
      this.dialagoContextMenuAction.emit({ action: PlanogramActionMenuEnum.EDIT, planogram });
    } else {
      //TODO: Agragar accion al pulsar la card para el rol lector (ver PDF)
      // this.dialagoContextMenuAction.emit({ action: PlanogramActionMenuEnum.RESTORE, planogram });
    }
  }

  trackByFnModules = (index: number, item: PlanogramsSummaryItemGroupBy) => item;
  trackByFnGroupBy = (index: number, item: { estado: string; items: PlanogramsSummaryItem[] }) => item;
  trackByFnPlanograms = (index: number, item: PlanogramsSummaryItem) => item.codigo;
  trackByFn = (index: number, item: PlanogramActionMenu) => item;
  trackByFnFamilias = (index: number, item: FamiliasSummary) => item;

  onErrorImgLoad(familia: FamiliasSummary) {
    familia.pictograma = './assets/img/families-without-pictogram.png';
  }

  clickPlanogramCard(planogram: PlanogramsSummaryItem) {
    const isNotReader = this.role !== this.roleList.READER;
    if (isNotReader) {
      this.dialagoContextMenuAction.emit({ action: this.planogramActionMenuEnum.EDIT, planogram });
    } else {
      // TODO CARLOS: descargar PDF
      this.printService.getPdfFileByCode(planogram.codigo).subscribe((val) => {
        const source = `data:application/pdf;base64,${val.pdf}`;
        const link = document.createElement('a');
        link.href = source;
        link.download = `modulo_${val.code}.pdf`;
        link.click();
        link.remove();
      });
    }
  }
}
