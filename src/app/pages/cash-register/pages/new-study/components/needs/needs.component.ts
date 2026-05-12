import {
  Component,
  Input,
  ViewChild,
  OnInit,
  OnChanges,
  SimpleChanges,
  ElementRef,
  ChangeDetectorRef
} from '@angular/core';
import { MIconService } from '@mercadona/icons';
import { informationCircleSvg, signBadgeCircleBoldSvg } from '@mercadona/icons/svg';
import { MPaginatorComponent } from '@mercadona/components/paginator';
import { MTableDataSource, MTableVirtualScrollDataSource } from '@mercadona/components/table';
import { MDialogService } from '@mercadona/components/dialog';
import { MTranslateService } from '@mercadona/core/translate';
import { MAuthTokenService } from '@mercadona/core/auth-token';
import { CalculationService } from 'app/api/services/calculation/calculation.service';
import { NeedDataDetail, NeedDataSummary, NeedOptimalUseSummary } from 'app/api/models/need-data.interface';
import { OptimalUseModalComponent } from 'app/pages/cash-register/pages/new-study/modals/optimal-use-modal/optimal-use-modal.component';

@Component({
  selector: 'app-needs',
  templateUrl: './needs.component.html',
  styleUrls: ['./needs.component.scss']
})
export class NeedsComponent implements OnInit, OnChanges {
  @Input()
  needSummary: NeedDataSummary[];
  @Input()
  needDetail: NeedDataDetail[];
  @Input()
  calculationCode: number;

  displayedExitSaleColumns: string[] = [
    'Salida',
    'Tipo de venta',
    'Tendencia',
    'Línea/Ticket',
    'Simples min',
    'Tickets',
    'Venta'
  ];
  displayedColumns: string[];
  needSummaryDataSource: NeedDataSummary[];
  needDetailDataSource: MTableDataSource<NeedDataDetail>;

  paginator = {
    pageSize: 5,
    pageIndex: 0
  };

  @ViewChild(MPaginatorComponent) paginatorComponent!: MPaginatorComponent;
  @ViewChild('tableContentNeeds') myIdentifier: ElementRef;
  @ViewChild('headerContentNeeds') headerContentNeeds: ElementRef;

  userName: string | undefined;

  constructor(
    private calculationService: CalculationService,
    private dialogService: MDialogService,
    private iconService: MIconService,
    private translateService: MTranslateService,
    private authTokenService: MAuthTokenService,
    private changeDetectorRef: ChangeDetectorRef,
    private mTranslateService: MTranslateService
  ) {
    iconService.registerIcon(informationCircleSvg, signBadgeCircleBoldSvg);
  }

  ngOnInit(): void {
    this.authTokenService.user$.subscribe((res) => {
      const userName = res?.username || '';
      const index = userName.indexOf('\\');
      if (index !== -1) {
        this.userName = userName.substring(index + 1);
      } else {
        this.userName = userName;
      }
    });
  }

  // eslint-disable-next-line
  ngOnChanges(changes: SimpleChanges): void {
    // this.needDetailDataSource = new MTableDataSource(this.needDetail);
    // this.needDetailDataSource.paginator = this.paginatorComponent;

    // if (changes.needSummary.currentValue.lenght !== 0) {
    //   this.needSummaryDataSource = this.needSummary;
    // }
    // if (changes.needDetail.currentValue.lenght !== 0) {
    //   if (changes.needDetail.currentValue[0] !== undefined) {
    //     const exitCode = changes.needDetail.currentValue[0].codigoSalida;
    //     this.setDisplayedColumns(exitCode);
    //   }
    //   this.changeDetectorRef.detectChanges();
    // }
    this.needSummaryDataSource = this.needSummary;
    this.needDetailDataSource = new MTableVirtualScrollDataSource(this.needDetail);
    this.needDetailDataSource.paginator = this.paginatorComponent;
    if (changes.needDetail.currentValue !== null) {
      if (changes.needDetail.currentValue[0] !== undefined) {
        const exitCode = changes.needDetail.currentValue[0].codigoSalida;
        this.setDisplayedColumns(exitCode);
      }
      this.changeDetectorRef.detectChanges();
    }
  }

  setDisplayedColumns(exitCode: number) {
    if (exitCode === -1) {
      this.displayedColumns = ['need', 'sections', 'date', 'sale', 'action'];
    } else {
      this.displayedColumns = ['exit', 'need', 'sections', 'date', 'sale', 'action'];
    }
  }

  openOptimalUseModal(selectedElement: NeedDataDetail) {
    // this.calculationService.getOptimalUseDetailMocky().subscribe((response: NeedOptimalUseSummary) => {
    //   const optimalUseInfo = response.datos.necesidades;
    //   const modalConfig = {
    //     data: { selectedNeed: selectedElement, optimalUse: optimalUseInfo },
    //     width: '100%',
    //     height: '100%',
    //     minWidth: 866,
    //     maxWidth: 866,
    //     minHeight: 900,
    //     maxHeight: 1003
    //   };
    //   this.dialogService.open(OptimalUseModalComponent, modalConfig);
    // });

    const params = {
      locale: this.translateService.getActiveLocale().replace('-', '_'),
      codigoUsuarioCreacion: this.userName,
      datos: {
        codigoCalculo: this.calculationCode,
        codigoSalida: selectedElement.codigoSalida,
        fechaNecesidad: selectedElement.fechaNecesidad
      }
    };

    this.calculationService.getOptimalUseDetail(params).subscribe((response: NeedOptimalUseSummary) => {
      const optimalUseInfo = response.datos.necesidades;
      const modalConfig = {
        data: { selectedNeed: selectedElement, optimalUse: optimalUseInfo },
        width: '100%',
        height: 'auto',
        minWidth: 866,
        maxWidth: 866
        //maxHeight: 1003
      };
      this.dialogService.open(OptimalUseModalComponent, modalConfig);
    });
  }

  // eslint-disable-next-line
  trackSale(_index: any, item: any) {
    return item ? item.codigoSalida : undefined;
  }

  // eslint-disable-next-line
  trackColumn(_index: any, item: any) {
    return item ? item : undefined;
  }
}
