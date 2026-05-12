import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { MSortDirective } from '@mercadona/components/sort';
import { MTableDataSource } from '@mercadona/components/table';
import { MTranslateService } from '@mercadona/core/translate';
import { MIconService } from '@mercadona/icons';
import {
  addCircleSvg,
  arrowDown1Svg,
  arrowUp1Svg,
  binSvg,
  checkCircle1Svg,
  commonFileDouble2Svg,
  cursorSelectFrameSvg,
  navigationMenuVerticalBoldSvg,
  pencil1Svg,
  removeBoldSvg
} from '@mercadona/icons/svg';
import { I18N_PAGE } from '@pages/planograms/config/i18n_paginator_override';
import { PlanogramRoleEnum, PlanogramRoleType } from '@pages/planograms/config/planogram-role';
import { PlanogramActionMenuEnum, PlanogramActionMenuType, PLANOGRAM_ACTION_MENU } from '@pages/planograms/model';
import { PublicationStatusEnum } from '@pages/planograms/model/publication-status';
import { FamiliasSummary, PlanogramsSummary, PlanogramsSummaryItem } from 'app/api/models';
import { AuthenticationService } from 'app/core/service/auth/autentication.service';

@Component({
  selector: 'app-planogram-table',
  templateUrl: './planogram-table.component.html',
  styleUrls: ['./planogram-table.component.scss']
})
export class PlanogramTableComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('mpaginator') paginatorComponent!: MPaginatorComponent;
  @ViewChild(MSortDirective) sort: MSortDirective;
  @Input() planograms: PlanogramsSummary[] = [];
  @Output() dialagoContextMenuAction = new EventEmitter<{
    action: PlanogramActionMenuType;
    planogram: PlanogramsSummaryItem;
  }>();
  @Output() dialogVersiones = new EventEmitter<PlanogramsSummaryItem>();
  publicationStatusEnum = PublicationStatusEnum;
  planogramActionMenuEnum = PlanogramActionMenuEnum;
  codPlanograma: number;
  familias: FamiliasSummary[];
  dataSource!: MTableDataSource<PlanogramsSummaryItem>;
  displayedColumns: string[] = [
    'estructura',
    'familia',
    'numeroModulos',
    'geografia',
    'usuarioCreacion',
    'fechaCreacion',
    'otrasVersiones',
    'estado',
    'actions'
  ];
  planogramActionMenu = PLANOGRAM_ACTION_MENU;
  paginator = {
    pageSize: 8,
    pageSizeOptions: [8, 10, 20],
    pageIndex: 0
  };
  role: PlanogramRoleType;

  constructor(
    mIconService: MIconService,
    private authService: AuthenticationService,
    mTranslateService: MTranslateService
  ) {
    mIconService.registerIcon(
      arrowDown1Svg,
      arrowUp1Svg,
      addCircleSvg,
      navigationMenuVerticalBoldSvg,
      binSvg,
      checkCircle1Svg,
      commonFileDouble2Svg,
      pencil1Svg,
      removeBoldSvg,
      cursorSelectFrameSvg
    );
    mTranslateService.setTranslation('m-paginator', I18N_PAGE);
  }
  ngOnInit(): void {
    this.authService.role$.subscribe((role) => {
      this.role = role as PlanogramRoleType;
      this.planogramActionMenu = PLANOGRAM_ACTION_MENU.filter((f) => f.role.includes(this.role));
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const currentValue = changes.planograms.currentValue as PlanogramsSummary[];
    this.initDataSource(currentValue);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginatorComponent;
    this.dataSource.sort = this.sort;
  }

  initDataSource(data: PlanogramsSummary[]) {
    const modulesPlanogramsItems = data ? data.flatMap((rs) => rs.planogramas) : [];
    this.dataSource = new MTableDataSource(modulesPlanogramsItems);
    this.dataSource.paginator = this.paginatorComponent;
    this.dataSource.sort = this.sort;
  }

  clickOnPlanogram(planogram: PlanogramsSummaryItem) {
    if ([PlanogramRoleEnum.MANAGER, PlanogramRoleEnum.EXECUTOR].includes(this.role)) {
      this.dialagoContextMenuAction.emit({ action: PlanogramActionMenuEnum.EDIT, planogram });
    } else {
      this.dialagoContextMenuAction.emit({ action: PlanogramActionMenuEnum.RESTORE, planogram });
    }
  }

  trackByFn = (index: number, item: unknown) => item;
}
