import { Component, OnChanges, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MTableDataSource, MTableVirtualScrollDataSource } from '@mercadona/components/table';
import { MIconService } from '@mercadona/icons';
import { informationCircleSvg, signBadgeCircleBoldSvg } from '@mercadona/icons/svg';
import { CalculationHistoryInfo } from 'app/api/models/calculation.interface';

@Component({
  selector: 'app-historical-table',
  templateUrl: './historical-table.component.html',
  styleUrls: ['./historical-table.component.scss']
})
export class HistoricalTableComponent implements OnChanges {
  @Input()
  tableData: CalculationHistoryInfo[] = [];
  resetVirtualScroll: boolean;
  dataSource: MTableDataSource<CalculationHistoryInfo>;
  displayedColumns = ['creationDate', 'modificationDate', 'center', 'calculationType', 'status', 'comment', 'action'];

  constructor(private router: Router, private iconService: MIconService) {
    iconService.registerIcon(informationCircleSvg, signBadgeCircleBoldSvg);
  }

  ngOnChanges(): void {
    this.resetStyleVirtualScroll();
    this.dataSource = new MTableVirtualScrollDataSource(this.tableData);
  }

  resetStyleVirtualScroll() {
    this.resetVirtualScroll = true;
    setTimeout(() => {
      this.resetVirtualScroll = false;
    }, 250);
  }

  redirectToStudyDetail(calculation: CalculationHistoryInfo) {
    const calculationCode = calculation.codigoCalculo;
    this.router.navigate(['/cajas/nuevo-estudio'], {
      state: { code: calculationCode, centerCode: calculation.codigoCentro, centerName: calculation.descCentro }
    });
  }
}
